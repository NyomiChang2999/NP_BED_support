set -e

cd "$WORKSPACE_FOLDER" && sqlcmd -S db -U sa -P "$MSSQL_SA_PASSWORD" -C -i .devcontainer/NPBookstore_Setup.sql
