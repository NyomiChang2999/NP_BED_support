set -e

sqlcmd -S localhost -U sa -P "${MSSQL_SA_PASSWORD}" -C -i .devcontainer/NPBookstore_Setup.sql
