# Technology badge sources

Most marks are restored byte-for-byte from this repository's previous website (`HEAD:assets/badges/`): Python, SQL, PyTorch, CatBoost, scikit-learn, Optuna, Spark, Kafka, ClickHouse, Airflow, Docker and Git.

New assets:

- `java.svg`: [Devicon Java](https://github.com/devicons/devicon/blob/master/icons/java/java-original.svg). MIT; see `DEVICON-LICENSE`.
- `ytsaurus.svg`: [YTsaurus UI app mark](https://github.com/ytsaurus/ytsaurus-ui/blob/6550f24bd8458ce9b29c346e5ed37fa7d24660af/packages/ui/src/ui/assets/img/svg/appLogo.svg), pinned to commit `6550f24bd8458ce9b29c346e5ed37fa7d24660af`. Apache-2.0; see `YTSAURUS-LICENSE`.

Linux and MLflow use the existing Simple Icons assets in `../brands/`.

Brand marks identify the technologies. Marks are loaded as separate SVG images so their internal gradients and style classes cannot collide. CSS slightly softens saturation to fit the site's palette and raises Java/Kafka/Optuna contrast on the dark background.
