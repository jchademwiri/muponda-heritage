import {
  getSpouses,
  getChildren,
  getChildrenOfUnion,
  type FamilyMember,
} from '@/data/families';

function personLabel(person: FamilyMember): string {
  return person.birthYear ? `${person.name} (b. ${person.birthYear})` : person.name;
}

function childLine(person: FamilyMember, level: number): string {
  return `${'  '.repeat(level)}- ${personLabel(person)}`;
}

function spouseLine(spouse: FamilyMember, level: number): string {
  return `${'  '.repeat(level)}- ♥ ${spouse.name}`;
}

function renderDescendants(
  person: FamilyMember,
  members: FamilyMember[],
  level: number
): string[] {
  const lines: string[] = [];

  const spouses = getSpouses(members, person.id);
  if (spouses.length > 0) {
    for (const spouse of spouses) {
      lines.push(spouseLine(spouse, level));
      const children = getChildrenOfUnion(members, person.id, spouse.id);
      for (const child of children) {
        lines.push(childLine(child, level + 1));
        lines.push(...renderDescendants(child, members, level + 2));
      }
    }
  } else {
    const children = getChildren(members, person.id);
    for (const child of children) {
      lines.push(childLine(child, level));
      lines.push(...renderDescendants(child, members, level + 1));
    }
  }

  return lines;
}

/**
 * Generates a Markdown outline (Markmap's input format) for one root
 * ancestor's branch: a top-level heading for the root, then a nested
 * bullet list for spouses/children. Markmap colors each top-level
 * branch distinctly and inherits that color down through its
 * descendants, and supports click-to-collapse/expand natively.
 */
export function generateMindmapOutline(root: FamilyMember, members: FamilyMember[]): string {
  return [`# ${personLabel(root)}`, ...renderDescendants(root, members, 0)].join('\n');
}
