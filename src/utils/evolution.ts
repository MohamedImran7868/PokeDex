import type { EvolutionLink } from "@PokeTypes/pokemon";
import { getIdFromUrl } from "@PokeUtils/typeColors";

export interface EvolutionNode {
  /** Species id, which is also the id of the species' default Pokémon. */
  id: number;
  species: string;
  depth: number;
  parent: EvolutionNode | null;
  children: EvolutionNode[];
}

/** How one member of a chain relates to another, seen from the first. */
export type EvolutionRelation = "evolve" | "shift" | "none";

export function buildEvolutionTree(
  link: EvolutionLink,
  parent: EvolutionNode | null = null
): EvolutionNode {
  const node: EvolutionNode = {
    id: getIdFromUrl(link.species.url),
    species: link.species.name,
    depth: parent ? parent.depth + 1 : 0,
    parent,
    children: [],
  };
  node.children = link.evolves_to.map((next) => buildEvolutionTree(next, node));
  return node;
}

export function flattenTree(root: EvolutionNode): EvolutionNode[] {
  return [root, ...root.children.flatMap(flattenTree)];
}

export function groupByStage(root: EvolutionNode): EvolutionNode[][] {
  const stages: EvolutionNode[][] = [];
  for (const node of flattenTree(root)) {
    (stages[node.depth] ??= []).push(node);
  }
  return stages;
}

/** "evolve" moves forward along a branch; "shift" goes back or across branches. */
export function evolutionRelation(
  nodes: EvolutionNode[],
  fromSpecies: string,
  toSpecies: string
): EvolutionRelation {
  const from = nodes.find((n) => n.species === fromSpecies);
  const to = nodes.find((n) => n.species === toSpecies);
  if (!from || !to || from === to) return "none";
  for (let node = to.parent; node; node = node.parent) {
    if (node === from) return "evolve";
  }
  return "shift";
}
