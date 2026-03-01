// DAG extraction from Value graph (port of trace_graph.ipynb)

import { Value } from './Value'

export interface GraphNode {
  id: number
  label: string
  op: string
  data: number
  grad: number
}

export interface GraphEdge {
  from: number
  to: number
}

export function trace(root: Value): { nodes: GraphNode[]; edges: GraphEdge[] } {
  const nodeSet = new Set<number>()
  const nodes: GraphNode[] = []
  const edges: GraphEdge[] = []

  const stack: Value[] = [root]
  while (stack.length > 0) {
    const v = stack.pop()!
    if (nodeSet.has(v.id)) continue
    nodeSet.add(v.id)
    nodes.push({
      id: v.id,
      label: v.label,
      op: v._op,
      data: v.data,
      grad: v.grad,
    })
    for (const child of v._prev) {
      edges.push({ from: child.id, to: v.id })
      stack.push(child)
    }
  }

  return { nodes, edges }
}
