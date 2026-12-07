# SUMMARY — indonesian-recipe-20261207

- Competition: [One Perfect Dish: The Indonesian Recipe](https://make.fun/bounty/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3) (`u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3`), closes 2026-12-07T18:00:00Z, $2, free entry.
- Entry (995 of 1000 chars max) — Rendang Sapi, Minangkabau, West Sumatra:

```
RENDANG SAPI (Minangkabau, West Sumatra) — Serves 4. Beef slow-braised in spiced coconut milk until dark and dry; the meat shreds under a fork.

Ingredients: 500 g beef chuck, 4 cm cubes; 400 ml coconut milk; 2 lemongrass, bruised; 3 kaffir lime leaves; 1 turmeric leaf; 2 cm galangal, sliced; 1 tbsp tamarind; 1 tsp salt; 1 tsp palm sugar. Paste: 8 red chillies, 6 shallots, 4 garlic, 2 cm ginger, 2 cm turmeric, 1 tsp coriander, 1/2 tsp cumin.

Steps: 1. Blend the paste smooth. 2. Fry paste in a wok, medium heat, 3 min, until fragrant. 3. Add beef, lemongrass, leaves, galangal; stir 5 min. 4. Pour in coconut milk, tamarind, salt, sugar; bring to a gentle boil, then low heat. 5. Simmer uncovered 2.5-3 hours, stirring every 15 min, until the milk splits, the oil rises and the sauce clings dark brown. 6. Rest 10 min; serve with steamed rice.

The kitchen smells of lemongrass and toasted coconut; the beef is dark at the edges, meltingly tender, its chilli warmth building, never burning.
```

- Judge: pairwise model judge (z-ai/glm-5.3-flash); weighs a concrete recipe with amounts and steps first, then authenticity, clarity to cook from, desirability, one dish throughout. Genuine Minangkabau rendang: fresh spice paste, coconut milk simmered uncovered until it splits, lemongrass/kaffir lime/turmeric leaf/galangal, no shortcut; every amount, time, heat level and doneness cue stated; last paragraph is pure appetite.
- Program: `main.ts` writes the entry to `/output/entry.txt`, deterministic, no network.
- Skill used: `brainstorming` for divergent dish selection (rendang beat nasi goreng, soto and gado-gado on authenticity + desirability + iconic status). No dedicated Indonesian-cookbook skill is installed; the recipe is written from culinary knowledge of Minangkabau rendang.
- Learning: the 1000-char gate forced real editing — first draft was 1,077 chars; the trim (dropping the "oily" clause, shortening the paste line, tightening the final paragraph) removed no ingredient, amount, time or doneness cue.

## Bundle + check

- Bundle: `~/workspace/makefun/indonesian-recipe-20261207-bundle.tar.gz` (291,561 bytes), sha256 `9a3a029ea54c75a236636dd69704ff262278aaf17595eebda03f653a470a8062`.
  3 sessions (mine db684b45 + parent 090fcf9f + root 85e3abe3), `--harness muse --provider meta --model muse-spark-1.3 --effort default --mcp none`, `--no-discover` + explicit `--session`, `--prompt-file ~/workspace/makefun/round4-prompt.txt --prompt-origin handed-off --prompt-via "coordinator brief to build agent"`.
- Check (kit CLI, this competition's kit): **13 pass, 1 failed, 5 skip, 5 submission-time** (full log: `~/workspace/makefun/indonesian-recipe-20261207-check.txt`).
  - thinking_revised PASS — main.ts final content from 3 write/edit messages; the transcripts account for 60 of 79 counted lines (75.9%: 60 authored, 0 pasted), at least 30% required.
  - thinking_priced FAIL (0 usage rows) — expected: my own usage rows are written only when this run completes. Coordinator: re-run the muse.db SELECT for agent_ids db684b45, 090fcf9f, 85e3abe3 after this turn ends, append rows to a usage file, re-bundle with `--muse-usage` and re-check before submitting.
  - Submission-time checks (repo_public, repo_owner, repo_created_after_open, commit_in_repo, duplicate_snapshot) decided at submit.
- NOTE: the bundle sha above is the final bundle for this entry (made after SUMMARY.md was committed); the coordinator still re-bundles for usage rows before submitting.

## Files the parent must push (exact repo contents)

- `main.ts`
- `entry.txt`
- `LICENSE`
- `README.md`
- `.makefun/owner.json`
- `BUILD_LOG.md`
- `SUMMARY.md`

Repo: `daystoreotc2/indonesian-recipe-20261207` (create after the competition opened; public).
