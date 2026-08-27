import { execFile } from "child_process"
import dotenv from "dotenv"
import path from "path"
import fs from "fs"

dotenv.config({
  path: path.resolve(process.cwd(), ".env")
})

const DB_URL = process.env.DB_URL

if (!DB_URL) {
  console.error("❌ Falta DB_URL en .env")
  process.exit(1)
}

const backupDir = path.resolve(process.cwd(), "src/backups")
const pgDump17WindowsPath = path.join(
  process.env.ProgramFiles ?? "C:\\Program Files",
  "PostgreSQL",
  "17",
  "bin",
  "pg_dump.exe",
)
const pgDumpExecutable =
  process.env.PG_DUMP_PATH ??
  (process.platform === "win32" && fs.existsSync(pgDump17WindowsPath)
    ? pgDump17WindowsPath
    : "pg_dump")

if (!fs.existsSync(backupDir)) {
  fs.mkdirSync(backupDir, { recursive: true })
}

const fecha = new Date().toISOString().replace(/[:.]/g, "-")
const filePath = path.join(backupDir, `backup_${fecha}.sql`)

const pgDumpArgs = [
  "--schema=public",
  "--schema-only",
  "--no-owner",
  "--no-privileges",
  "--clean",
  "--if-exists",
  "-f",
  filePath,
  DB_URL,
]

execFile(
  pgDumpExecutable,
  pgDumpArgs,
  { encoding: "utf8", windowsHide: true },
  (err, _stdout, stderr) => {
    if (err) {
      const detalle = (stderr.trim() || err.message)
        .split(DB_URL)
        .join("<DB_URL>")

      console.error("❌ Error en backup:")
      console.error(detalle)
      process.exitCode = 1
      return
    }

    try {
      let content = fs.readFileSync(filePath, "utf-8")

      // Limpiar metacomandos agregados por pg_dump.
      content = content
        .replace(/^\\restrict.*$/gm, "")
        .replace(/^\\unrestrict.*$/gm, "")

      // Inyectar el trigger automáticamente al final.
      const triggerSQL = `

-- 🔥 AUTO TRIGGER AUTH (GENERADO)
DROP TRIGGER IF EXISTS trigger_crear_usuario ON auth.users;

CREATE TRIGGER trigger_crear_usuario
AFTER INSERT ON auth.users
FOR EACH ROW
EXECUTE FUNCTION public.crear_usuario_desde_auth();

`

      content += triggerSQL

      fs.writeFileSync(filePath, content)

      console.log("✅ Backup completo con trigger incluido:")
      console.log(filePath)
    } catch (error) {
      const detalle = error instanceof Error ? error.message : String(error)

      console.error("❌ El backup se generó, pero no se pudo procesar:")
      console.error(detalle)
      process.exitCode = 1
    }
  },
)
