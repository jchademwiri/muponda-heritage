import {
  getSpouses,
  getChildren,
  getChildrenOfUnion,
  type FamilyMember,
} from '@/data/families';

function escapeLabel(text: string): string {
  return text.replace(/"/g, '&quot;');
}

function personLabel(person: FamilyMember): string {
  return person.birthYear ? `${person.name} (b. ${person.birthYear})` : person.name;
}

function buildLines(person: FamilyMember, members: FamilyMember[], depth: number): string[] {
  const indent = '  '.repeat(depth);
  const lines = [`${indent}${person.id}["${escapeLabel(personLabel(person))}"]`];

  const spouses = getSpouses(members, person.id);
  if (spouses.length > 0) {
    for (const spouse of spouses) {
      const spouseIndent = '  '.repeat(depth + 1);
      lines.push(`${spouseIndent}${spouse.id}(("${escapeLabel('♥ ' + spouse.name)}"))`);
      const children = getChildrenOfUnion(members, person.id, spouse.id);
      for (const child of children) {
        lines.push(...buildLines(child, members, depth + 2));
      }
    }
  } else {
    const children = getChildren(members, person.id);
    for (const child of children) {
      lines.push(...buildLines(child, members, depth + 1));
    }
  }

  return lines;
}

/** Generates Mermaid `mindmap` diagram source for one root ancestor's branch. */
export function generateMindmap(root: FamilyMember, members: FamilyMember[]): string {
  return ['mindmap', ...buildLines(root, members, 1)].join('\n');
}
