import { useMemo } from 'react'
import { Value } from '../../engine/Value'
import { MLP } from '../../engine/nn'
import { trace } from '../../engine/graph'
import { useTrainingStore } from '../../store/trainingStore'
import dagre from 'dagre'

function buildSampleGraph(config: { hiddenLayers: number[]; activation: 'relu' | 'tanh' | 'sigmoid' | 'gelu' }) {
  const model = new MLP(2, [...config.hiddenLayers.map(() => 1), 1], config.activation)
  const x1 = new Value(0.5)
  x1.label = 'x\u2081'
  const x2 = new Value(-0.3)
  x2.label = 'x\u2082'
  const out = model.call([x1, x2])
  const root = out instanceof Value ? out : (out as Value[])[0]
  root.label = 'out'
  root.backward()
  return trace(root)
}

export function ComputationGraph() {
  const { config } = useTrainingStore()

  const graph = useMemo(() => {
    try {
      const { nodes, edges } = buildSampleGraph({
        hiddenLayers: config.hiddenLayers,
        activation: config.activation,
      })

      const g = new dagre.graphlib.Graph()
      g.setGraph({ rankdir: 'LR', ranksep: 60, nodesep: 25 })
      g.setDefaultEdgeLabel(() => ({}))

      for (const node of nodes) {
        g.setNode(String(node.id), { width: 80, height: 30, ...node })
      }
      for (const edge of edges) {
        g.setEdge(String(edge.from), String(edge.to))
      }

      dagre.layout(g)

      const layoutNodes = g.nodes().map((id) => {
        const node = g.node(id)
        return { ...node, id }
      })
      const layoutEdges = g.edges().map((e) => ({
        points: g.edge(e).points,
        from: e.v,
        to: e.w,
      }))

      return { nodes: layoutNodes, edges: layoutEdges }
    } catch {
      return null
    }
  }, [config.hiddenLayers, config.activation])

  if (!graph || graph.nodes.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center text-ink-muted text-xs">
        Computation graph
      </div>
    )
  }

  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity
  for (const n of graph.nodes) {
    if (n.x < minX) minX = n.x; if (n.x > maxX) maxX = n.x
    if (n.y < minY) minY = n.y; if (n.y > maxY) maxY = n.y
  }
  const pad = 60
  const vb = `${minX - pad} ${minY - pad} ${maxX - minX + pad * 2} ${maxY - minY + pad * 2}`

  return (
    <div className="w-full h-full overflow-x-auto">
    <svg viewBox={vb} className="w-full h-full" preserveAspectRatio="xMidYMid meet">
      {graph.edges.map((edge, i) => {
        const pts = edge.points
        if (!pts || pts.length < 2) return null
        const d = `M ${pts[0].x} ${pts[0].y} ${pts.slice(1).map((p: any) => `L ${p.x} ${p.y}`).join(' ')}`
        return (
          <path
            key={i}
            d={d}
            fill="none"
            stroke="rgba(26,26,26,0.15)"
            strokeWidth={1}
          />
        )
      })}

      {graph.nodes.map((node: any) => {
        const isOp = !!node.op && node.op !== ''
        const hasLabel = !!node.label
        return (
          <g key={node.id}>
            <rect
              x={node.x - 38}
              y={node.y - 13}
              width={76}
              height={26}
              rx={4}
              fill={isOp ? 'rgba(184,115,51,0.08)' : 'rgba(45,106,79,0.06)'}
              stroke={isOp ? 'rgba(184,115,51,0.25)' : 'rgba(26,26,26,0.1)'}
              strokeWidth={0.5}
            />
            <text
              x={node.x}
              y={node.y - 1}
              textAnchor="middle"
              fill={isOp ? '#B87333' : '#1A1A1A'}
              fontSize={8}
              fontFamily="IBM Plex Mono, monospace"
            >
              {hasLabel ? node.label : isOp ? node.op : node.data?.toFixed(2)}
            </text>
            <text
              x={node.x}
              y={node.y + 9}
              textAnchor="middle"
              fill="#A39E93"
              fontSize={6}
              fontFamily="IBM Plex Mono, monospace"
            >
              {typeof node.grad === 'number' ? `\u2207${node.grad.toFixed(2)}` : ''}
            </text>
          </g>
        )
      })}
    </svg>
    </div>
  )
}
