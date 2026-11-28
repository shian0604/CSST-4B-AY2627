import os
from flask import Flask, redirect, send_from_directory
import json
import numpy as np
from flask import jsonify
from sklearn.datasets import fetch_lfw_people
from sklearn.model_selection import train_test_split
from sklearn.decomposition import PCA
from sklearn.svm import SVC
from sklearn.metrics import classification_report

app = Flask(__name__, static_folder="static")
TEMPLATE_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "template")


@app.route("/")
def root():
    return redirect("/template/index.html")


@app.route("/activity/<int:lab_id>")
def activity_shortcut(lab_id: int):
    return redirect(f"/template/activity.html?lab={lab_id}")


@app.route("/template/<path:filename>")
def serve_template_file(filename: str):
    return send_from_directory(TEMPLATE_DIR, filename)

@app.route("/api/lab05/eigenfaces", methods=["GET"])
def api_lab05_eigenfaces():
    cache_path = os.path.join(app.static_folder, "data", "lfw_eigenfaces.json")
    if os.path.exists(cache_path):
        with open(cache_path, "r", encoding="utf-8") as f:
            return jsonify(json.load(f))

    # Task 1: Fetch real Labeled Faces in the Wild (LFW) dataset
    lfw_people = fetch_lfw_people(min_faces_per_person=70, resize=0.4)
    n_samples, h, w = lfw_people.images.shape
    X = lfw_people.data.astype(np.float32)
    if X.max() <= 1.0:
        X = X * 255.0

    y = lfw_people.target
    target_names = lfw_people.target_names.tolist()

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42
    )

    # Task 2 & 3: Fit PCA (150 Eigenfaces) on X_train
    n_components = 150
    pca = PCA(
        n_components=n_components,
        svd_solver="randomized",
        whiten=True,
        random_state=42
    ).fit(X_train)

    X_train_pca = pca.transform(X_train)
    X_test_pca = pca.transform(X_test)

    # Task 4: Train RBF-kernel SVM on whitened Eigenface weights
    clf = SVC(kernel="rbf", class_weight="balanced", C=10.0, gamma="scale")
    clf.fit(X_train_pca, y_train)
    y_pred = clf.predict(X_test_pca)

    report = classification_report(
        y_test, y_pred, target_names=target_names, output_dict=True, zero_division=0
    )

    # Select balanced subset of real train/test faces for interactive browser visualization
    train_subset_idx = []
    for cls_id in range(len(target_names)):
        cls_indices = np.where(y_train == cls_id)[0][:6]
        train_subset_idx.extend(cls_indices.tolist())

    # Prioritize showing both correct predictions and real misclassified X_test faces
    wrong_idx = np.where(y_pred != y_test)[0].tolist()
    right_idx = np.where(y_pred == y_test)[0].tolist()
    test_subset_idx = (wrong_idx[:12] + right_idx[:24])[:36]

    payload = {
        "n_samples": int(n_samples),
        "n_train": int(X_train.shape[0]),
        "n_test": int(X_test.shape[0]),
        "h": int(h),
        "w": int(w),
        "n_features": int(X.shape[1]),
        "n_components": int(n_components),
        "target_names": target_names,
        "mean_face": np.round(pca.mean_, 2).tolist(),
        "eigenfaces": np.round(pca.components_, 5).tolist(),
        "explained_variance": np.round(pca.explained_variance_, 3).tolist(),
        "explained_variance_ratio": np.round(pca.explained_variance_ratio_, 6).tolist(),
        "full_test_accuracy": round(float((y_pred == y_test).mean()), 4),
        "full_test_errors": int((y_pred != y_test).sum()),
        "classification_report": report,
        "train_faces": [
            {
                "pixels": np.round(X_train[i], 1).tolist(),
                "label": int(y_train[i]),
                "pca": np.round(X_train_pca[i, :60], 4).tolist()
            }
            for i in train_subset_idx
        ],
        "test_faces": [
            {
                "test_index": int(i),
                "pixels": np.round(X_test[i], 1).tolist(),
                "true_label": int(y_test[i]),
                "pred_label": int(y_pred[i]),
                "pca": np.round(X_test_pca[i, :60], 4).tolist()
            }
            for i in test_subset_idx
        ]
    }

    os.makedirs(os.path.dirname(cache_path), exist_ok=True)
    with open(cache_path, "w", encoding="utf-8") as f:
        json.dump(payload, f)

    return jsonify(payload)


if __name__ == "__main__":
    app.run(debug=True, port=5000)