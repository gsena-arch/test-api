import { existsSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const projectRoot = fileURLToPath(new URL("..", import.meta.url));
const schemaFile = join(projectRoot, "database.sql");
const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
    console.error("Erro: defina a variável DATABASE_URL antes de executar o comando.");
    console.error("PowerShell: $env:DATABASE_URL = 'postgresql://usuario:senha@host:5432/banco'; npm run db:create");
    console.error("Bash: DATABASE_URL=postgresql://usuario:senha@host:5432/banco npm run db:create");
    process.exit(1);
}

if (!existsSync(schemaFile)) {
    console.error(`Erro: arquivo não encontrado: ${schemaFile}`);
    process.exit(1);
}

const result = spawnSync("psql", [databaseUrl, "-v", "ON_ERROR_STOP=1", "-f", schemaFile], {
    stdio: "inherit",
});

if (result.error) {
    console.error("Erro ao executar o psql. Instale o PostgreSQL e verifique se o psql está no PATH.");
    console.error(result.error.message);
    process.exit(1);
}

process.exit(result.status ?? 1);
