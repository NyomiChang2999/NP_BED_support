set -e

WORKSPACE_FOLDER=/NP_BED_Starter

cd $WORKSPACE_FOLDER && sqlcmd -S db -U sa -P "${MSSQL_SA_PASSWORD:-MSDB4msce}" -C -i .devcontainer/NPBookstore_Setup.sql
