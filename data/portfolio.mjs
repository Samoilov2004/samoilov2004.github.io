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
    "description": "ML engineer working on recommendations at VK. Previously at Yandex Search.",
    "image": "images/social-card-v1.jpg",
    "imageAlt": "Mikhail Samoilov — ML Engineer, with his photograph of Avachinsky volcano in Kamchatka",
    "width": 1200,
    "height": 630
  },
  "introduction": "I build recommender systems at VK. Before that, I was a data scientist at Yandex Search.",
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
  "contacts": {
    "github": {
      "label": "GitHub",
      "icon": "brand:github",
      "href": "https://github.com/Samoilov2004"
    },
    "telegram": {
      "label": "Telegram",
      "icon": "telegram",
      "href": "https://t.me/samoilov_ma"
    },
    "email": {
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
    }
  },
  "profiles": [
    {
      "label": "Kaggle",
      "href": "https://www.kaggle.com/samoilovmikhail"
    },
    {
      "label": "LeetCode",
      "href": "https://leetcode.com/u/Cro-Magnon/"
    },
    {
      "label": "Google Scholar",
      "href": "https://scholar.google.com/citations?user=aFTmSyYAAAAJ&hl=ru"
    }
  ],
  "toolGroups": [
    {
      "id": "languages-engineering",
      "label": "Languages & engineering",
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
      "label": "Machine learning",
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
      "label": "Data & pipelines",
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
      "logo": "assets/logos/vk.png",
      "url": "https://vk.company/",
      "startDate": "2026-12",
      "current": true
    },
    {
      "role": "Data Scientist",
      "company": "Yandex",
      "team": "Trust & Safety",
      "description": "I trained and deployed models to flag spam and fraud in search results. I also automated data labeling.",
      "start": "Feb 2025",
      "end": "Dec 2026",
      "logo": "assets/logos/yandex.png",
      "url": "https://ya.ru/",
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
          "degreeLabel": "B.Sc. coursework",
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
