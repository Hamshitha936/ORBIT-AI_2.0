"""
Local Embeddings Service - ORBIT AI

Loads a local sentence-transformer model once at import time and precomputes
embeddings for the curated career dataset. All matching happens on-device
with no external API calls, so every request is fresh, local computation.
"""
import json
import os
from typing import Dict, List

import numpy as np
from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity

_DATA_PATH = os.path.join(os.path.dirname(__file__), "..", "data", "career_data.json")

# Loaded once per process. Downloads the model on first run (~80MB), then
# runs fully offline for every subsequent call.
_model = SentenceTransformer("all-MiniLM-L6-v2")

with open(_DATA_PATH, "r", encoding="utf-8") as f:
    CAREER_DATA: List[Dict] = json.load(f)


def _entry_text(entry: Dict) -> str:
    skills_text = " ".join(entry.get("required_skills", []))
    return f"{entry['description']} {skills_text}"


# Precompute embeddings for every entry in the dataset at startup.
_CAREER_EMBEDDINGS = _model.encode(
    [_entry_text(entry) for entry in CAREER_DATA],
    convert_to_numpy=True,
    normalize_embeddings=True,
)


def get_top_matches(query_text: str, top_n: int = 4) -> List[Dict]:
    """
    Embed query_text fresh and return the top_n most similar career_data
    entries ranked by cosine similarity.

    Returns: [{"role": str, "similarity": float, "entry": dict}, ...]
    """
    query_embedding = _model.encode(
        [query_text], convert_to_numpy=True, normalize_embeddings=True
    )
    similarities = cosine_similarity(query_embedding, _CAREER_EMBEDDINGS)[0]

    ranked_indices = np.argsort(similarities)[::-1][:top_n]

    return [
        {
            "role": CAREER_DATA[i]["role"],
            "similarity": float(similarities[i]),
            "entry": CAREER_DATA[i],
        }
        for i in ranked_indices
    ]
