import datos from '../server/data/portafolio.json' with { type: 'json' }
export default function handler(req, res) { res.status(200).json(datos) }
