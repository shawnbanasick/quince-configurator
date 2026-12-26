import type { Paragraph } from "docx";
import { heading, label, paragraph, participantResponseParagraph } from "./wordText";
import { collectPostsortEntries } from "./postsortResearchData";
import { isEnabled } from "./wordExportTypes";
import type { WordLabels, WordRecord } from "./wordExportTypes";

interface PostsortComment {
  participant: string;
  participantIndex: number;
  score: number | null;
  column: string;
  slot: string | null;
  text: string;
}

/**
 * Group comments by the statement ID recorded with each comment, not by
 * column capacity. This also handles unforced Q-sorts and variable comment
 * counts. The original column and participant identifier remain attached.
 */
export function wordPostsortSummary(
  data: readonly WordRecord[],
  statements: readonly string[],
  names: readonly string[],
  showPostsort: unknown,
  labels: WordLabels,
): Paragraph[] {
  if (!isEnabled(showPostsort)) return [];
  if (names.length !== data.length) {
    throw new Error("Post-sort summary participant mismatch");
  }

  const groups = new Map<number, PostsortComment[]>();
  const unmatched: PostsortComment[] = [];

  for (const entry of collectPostsortEntries(data,statements.length)) {
    if (!entry.responded) continue;
    const comment: PostsortComment={...entry,participant:names[entry.participantIndex]};
    if(entry.statementNumber===null)unmatched.push(comment);
    else {
      const group=groups.get(entry.statementNumber)??[];
      group.push(comment);
      groups.set(entry.statementNumber,group);
    }
  }

  const output: Paragraph[] = [
    heading(label(labels, "postsortCommentsSummary", "Post-sort comments summary"), 1, true),
  ];
  const addGroups = (comments: PostsortComment[], showSlot = false) => {
    // Each recorded score has its own heading. Unknown column keys remain
    // separate so no source information is lost.
    const byColumn = new Map<number | string, PostsortComment[]>();
    for (const comment of comments) {
      const key = comment.score ?? comment.column;
      const entries = byColumn.get(key) ?? [];
      entries.push(comment);
      byColumn.set(key, entries);
    }
    const rank = (key: number | string): number =>
      typeof key === "string" ? 3 : key > 0 ? 0 : key < 0 ? 1 : 2;
    const ordered = [...byColumn].sort(([a], [b]) => {
      const difference = rank(a) - rank(b);
      if (difference) return difference;
      if (typeof a === "number" && typeof b === "number") {
        return a > 0 ? b - a : a - b;
      }
      return String(a).localeCompare(String(b));
    });
    for (const [key, entries] of ordered) {
      const title = typeof key === "number"
        ? `${label(labels, "postsortColumn", "Column")} ${key > 0 ? "+" : ""}${key}`
        : `${label(labels, "postsortUnknownValues", "Unknown values")}: ${key}`;
      output.push(paragraph(title, {
        indent: { start: 200 }, keepNext: true, spacing: { before: 60, after: 0 },
      }, true));
      entries.sort((a, b) => a.participantIndex - b.participantIndex);
      for (const comment of entries) {
        output.push(participantResponseParagraph(
          comment.participantIndex, comment.participant, comment.text,
          showSlot ? comment.slot ?? undefined : undefined,
        ));
      }
    }
  };

  for (const [number, comments] of [...groups].sort(([a], [b]) => a - b)) {
    output.push(heading(
      `s${number}: ${statements[number - 1]} (${label(labels, "postsortCommentCount", "Comments")}: ${comments.length})`,
      2,
    ));
    addGroups(comments);
  }
  if (unmatched.length) {
    output.push(heading(label(labels, "postsortUnmatchedComments", "Unmatched post-sort comments"), 2));
    addGroups(unmatched, true);
  }
  if (!groups.size && !unmatched.length) {
    output.push(paragraph(label(labels, "postsortNoComments", "No post-sort comments were provided.")));
  }
  return output;
}
