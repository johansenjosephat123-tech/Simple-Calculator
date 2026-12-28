# Simple Calculator

A dependency-free command-line calculator built with Node.js. It supports
addition, subtraction, multiplication, and division.

## Run it

Install Node.js, then run:

```text
npm start
```

Enter the first number, an operation (`+`, `-`, `*`, or `/`), and the second
number. Run the tests with `npm test`.

## Assignment 4.1 — Individual Git workflow

After installing Git, open PowerShell in this project folder and create the
initial repository:

```powershell
git init -b main
git add README.md package.json
git commit -m "docs: describe calculator project"
git add src/calculator.js
git commit -m "feat: implement basic arithmetic"
git add src/cli.js
git commit -m "feat: add interactive calculator"
git add test/calculator.test.js
git commit -m "test: cover arithmetic and invalid inputs"
```


```powershell
git switch -c feature/modulo
# Implement remainder (%) in src/calculator.js and add a focused test.
npm test
git add src/calculator.js test/calculator.test.js
git commit -m "feat: support modulo operation"
git switch main
git merge --no-ff feature/modulo -m "merge: add modulo operation"
```

Show and save the commit graph:

```powershell
git log --oneline --graph --decorate --all
```

The graph displays one-line commit summaries and branch/tag labels. A `*`
marks each commit, while the connecting lines show parent/child relationships;
the feature branch and its merge commit make the branch-and-merge workflow
visible.

Create an empty repository on GitHub or GitLab, then connect and push it (replace
the URL with your own repository URL):

```powershell
git remote add origin https://github.com/YOUR-USERNAME/simple-calculator.git
git push -u origin main
git push origin feature/modulo
```

Submit the resulting repository URL with the assignment.

## Assignment 4.2 — Collaborative scenario

Complete this part with a real collaborator and repository account:

1. One student creates a remote repository and invites the other student as a
   collaborator in the repository's access settings.
2. The collaborator clones the project, creates a feature branch, makes a
   change, commits it, pushes the branch, and opens a pull/merge request.
3. The repository owner reviews the request, leaves feedback if needed, and
   merges it after approval.
4. To practice a conflict, both students edit the same line in the same file on
   separate branches. Push both changes and merge one branch first.
5. Merge the other branch into the updated target branch. Git marks the
   conflicting sections with `<<<<<<<`, `=======`, and `>>>>>>>`. Agree on the
   intended final content, remove the markers, test the project, then stage and
   commit the resolution:

   ```powershell
   git add path/to/conflicted-file
   git commit -m "fix: resolve shared-file merge conflict"
   ```

6. Capture screenshots of the marked conflict and the resolved file/commit,
   then include them and the final `git log --oneline --graph --decorate --all`
   output in the submission.

Do not present the collaboration, conflict, screenshots, or remote push as
completed until they have actually been performed with the other student.
