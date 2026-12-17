// Imported by every component under src/.
export const strings = {
  scoreList: {
    title: "Scores",
    empty: "No scores yet. Add the first score the choir owns.",
    addAction: "Add score",
    copiesCount: (held: number, total: number) => `${held} of ${total} copies on loan`,
  },
  singerList: {
    title: "Singers",
    empty: "No singers yet. Add the singers of the choir.",
    addAction: "Add singer",
  },
  notice: {
    scoreAdded: (title: string) => `${title} added`,
    saveFailed: "Couldn't save. Check your connection and try again.",
  },
};
