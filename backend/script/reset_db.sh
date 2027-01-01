
echo "Voulez-vous vraiment supprimer et reecrer la base de donnee ?"
read confirm 
if [[ "$confirm" == "yes" ]]; then 
    psql -U $1 -d $2 -c "DROP DATABASE IF EXISTS dede_commune " 
    psql -U $1 -d $2 -c "CREATE DATABASE dede_commune;" 
fi
