set -e

WORKSPACE_FOLDER=/NP_BED_Starter

cd $WORKSPACE_FOLDER
	&& sqlcmd -S localhost -U sa -P "${MSSQL_SA_PASSWORD:-MSDB4msce}" -C -i .devcontainer/NPBookstore_Setup.sql
