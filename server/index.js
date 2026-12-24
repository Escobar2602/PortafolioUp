import express from 'express'
import { readFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const app = express()
const PORT = process.env.PORT || 3000
const ruta = (p) => fileURLToPath(new URL(p, import.meta.url))

// Se lee el archivo en cada petición: editas el JSON, recargas y listo.
app.get('/api/portafolio', async (req, res) => {
  try {
    res.json(JSON.parse(await readFile(ruta('./data/portafolio.json'), 'utf8')))
  } catch (error) {
    console.error('Error leyendo portafolio.json:', error.message)
    res.status(500).json({ error: 'No se pudo leer el portafolio' })
  }
})

// En producción, Node también sirve la web compilada
const dist = ruta('../client/dist')
if (existsSync(dist)) app.use(express.static(dist))

app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`))
