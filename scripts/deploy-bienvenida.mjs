import { execFileSync } from "node:child_process"
import { fileURLToPath } from "node:url"

const [bucket, distributionId] = process.argv.slice(2)

if (!bucket || !distributionId || !/^[a-z0-9][a-z0-9.-]+[a-z0-9]$/.test(bucket) || !/^[A-Z0-9]+$/.test(distributionId)) {
  console.error("Uso: npm run deploy:bienvenida -- NOMBRE_BUCKET ID_DISTRIBUCION_CLOUDFRONT")
  process.exit(1)
}

const source = fileURLToPath(new URL("../public/bienvenida/index.html", import.meta.url))

// Cover direct S3 access and common CloudFront HTML/index rewrites.
for (const key of ["bienvenida", "bienvenida.html", "bienvenida/index.html"]) {
  execFileSync("aws", [
    "s3", "cp", source, `s3://${bucket}/${key}`,
    "--content-type", "text/html; charset=utf-8",
    "--cache-control", "public, max-age=300",
  ], { stdio: "inherit" })
}

execFileSync("aws", [
  "cloudfront", "create-invalidation",
  "--distribution-id", distributionId,
  "--paths", "/bienvenida", "/bienvenida/", "/bienvenida.html", "/bienvenida/index.html",
], { stdio: "inherit" })
