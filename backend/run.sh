docker rm -f backend-app-1 
docker rm -f backend-db-1 
docker rm -f backend-nginx-1
docker build --network=host -t mon-app .
# docker run -d --name app_node --network mon-reseau -p 3000:3000 mon-app
docker compose --env-file env.txt up -d