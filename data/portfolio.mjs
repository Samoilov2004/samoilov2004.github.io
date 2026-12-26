// Personal portfolio content. Enable noindex only for private draft previews.
// Bachelor studies are one education entry with two consecutive institutions.
export const portfolio = {
  "name": {
    "first": "Mikhail",
    "last": "Samoilov"
  },
  "siteName": "samoilov2004.github.io",
  "siteUrl": "https://samoilov2004.github.io/",
  "role": "Machine Learning Engineer",
  "social": {
    "role": "ML Engineer",
    "description": "Recommender systems, Trust & Safety, and applied machine learning.",
    "image": "images/social-card-v1.jpg",
    "imageAlt": "Mikhail Samoilov — ML Engineer, with his photograph of Avachinsky volcano in Kamchatka",
    "width": 1200,
    "height": 630
  },
  "introduction": "I build applied machine learning systems, with experience in Trust & Safety and a focus on recommender systems.",
  "hero": {
    "image": "images/avachinsky.webp",
    "width": 1448,
    "height": 1086,
    "alt": "Avachinsky volcano in Kamchatka, photographed by Mikhail Samoilov",
    "title": "Avachinsky volcano",
    "location": "Kamchatka",
    "credit": "Photo by me"
  },
  "navigation": [
    {
      "label": "About",
      "id": "about"
    },
    {
      "label": "Experience",
      "id": "experience"
    },
    {
      "label": "Education",
      "id": "education"
    },
    {
      "label": "Contact",
      "id": "contact"
    }
  ],
  "contacts": [
    {
      "label": "GitHub",
      "icon": "brand:github",
      "href": "https://github.com/Samoilov2004"
    },
    {
      "label": "Telegram",
      "icon": "telegram",
      "href": "https://t.me/samoilov_ma"
    },
    {
      "label": "Email",
      "icon": "mail",
      "addresses": [
        {
          "audience": "RU",
          "address": "samoilov.m1@yandex.ru"
        },
        {
          "audience": "International",
          "shortAudience": "Intl",
          "address": "kryiska9@gmail.com"
        }
      ]
    },
    {
      "label": "More",
      "footer": false,
      "links": [
        {
          "label": "Kaggle",
          "icon": "kaggle",
          "href": "https://www.kaggle.com/samoilovmikhail"
        },
        {
          "label": "LeetCode",
          "icon": "leetcode",
          "href": "https://leetcode.com/u/Cro-Magnon/"
        },
        {
          "label": "Google Scholar",
          "icon": "googlescholar",
          "href": "https://scholar.google.com/citations?user=aFTmSyYAAAAJ&hl=ru"
        }
      ]
    }
  ],
  "toolGroups": [
    {
      "id": "languages-engineering",
      "label": "Languages & Engineering",
      "tools": [
        { "name": "Python", "image": "assets/badges/python.svg" },
        { "name": "Java", "image": "assets/badges/java.svg" },
        { "name": "SQL", "image": "assets/badges/sql.svg" },
        { "name": "Docker", "image": "assets/badges/docker.svg" },
        { "name": "Git", "image": "assets/badges/git.svg" },
        { "name": "Linux", "icon": "brand:linux" }
      ]
    },
    {
      "id": "machine-learning",
      "label": "Machine Learning",
      "tools": [
        { "name": "PyTorch", "image": "assets/badges/pytorch.svg" },
        { "name": "CatBoost", "image": "assets/badges/catboost.svg" },
        { "name": "scikit-learn", "image": "assets/badges/scikit-learn.svg" },
        { "name": "Optuna", "image": "assets/badges/optuna.svg" },
        { "name": "MLflow", "icon": "brand:mlflow" }
      ]
    },
    {
      "id": "data-pipelines",
      "label": "Data & Pipelines",
      "tools": [
        { "name": "YTsaurus", "image": "assets/badges/ytsaurus.svg" },
        { "name": "Spark", "image": "assets/badges/spark.svg" },
        { "name": "Kafka", "image": "assets/badges/kafka.svg" },
        { "name": "ClickHouse", "image": "assets/badges/clickhouse.svg" },
        { "name": "Airflow", "image": "assets/badges/apache-airflow.svg" }
      ]
    }
  ],
  "experience": [
    {
      "role": "ML Engineer",
      "company": "VK",
      "team": "Recommender Systems",
      "start": "Dec 2026",
      "end": "Present",
      "icon": "brand:vk",
      "startDate": "2026-12",
      "current": true
    },
    {
      "role": "Data Scientist",
      "company": "Yandex",
      "team": "Trust & Safety",
      "description": "Built ML models for cleaner, safer search — detecting spam and fraud, automating data labeling, and bringing experiments into production.",
      "start": "Feb 2025",
      "end": "Dec 2026",
      "monogram": "Я",
      "startDate": "2025-02",
      "endDate": "2026-12"
    }
  ],
  "education": [
    {
      "degree": "M.Sc.",
      "dates": "2026 – 2028",
      "institutions": [
        {
          "name": "MEPhI",
          "program": "Chemoinformatics & Computational Methods",
          "logo": "assets/logos/mephi-mark.svg"
        }
      ]
    },
    {
      "degree": "B.Sc.",
      "dates": "2022 – 2026",
      "institutions": [
        {
          "name": "MIPT",
          "program": "Biophysics",
          "dates": "2022 – 2024",
          "logo": "assets/logos/mipt.svg"
        },
        {
          "name": "ROSBIOTECH",
          "program": "Artificial Intelligence & Software Engineering",
          "dates": "2024 – 2026",
          "logo": "assets/logos/rosbiotech-light.svg"
        }
      ]
    }
  ],
  "noindex": false
};
