echo "$1"

TIMESTAMP=$(date +"%Y_%m_%d_%H%M%S")

FILENAME="src/database/migrations/${TIMESTAMP}_$1.sql"

touch "$FILENAME"

echo "Fichier créé : ${FILENAME}"

