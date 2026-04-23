# Graph Report - C:\Users\HP\OneDrive\Desktop\tools  (2026-04-23)

## Corpus Check
- 35 files · ~23,494 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 74 nodes · 66 edges · 29 communities detected
- Extraction: 62% EXTRACTED · 38% INFERRED · 0% AMBIGUOUS · INFERRED: 25 edges (avg confidence: 0.8)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Community 0|Community 0]]
- [[_COMMUNITY_Community 1|Community 1]]
- [[_COMMUNITY_Community 2|Community 2]]
- [[_COMMUNITY_Community 3|Community 3]]
- [[_COMMUNITY_Community 4|Community 4]]
- [[_COMMUNITY_Community 5|Community 5]]
- [[_COMMUNITY_Community 6|Community 6]]
- [[_COMMUNITY_Community 7|Community 7]]
- [[_COMMUNITY_Community 8|Community 8]]
- [[_COMMUNITY_Community 9|Community 9]]
- [[_COMMUNITY_Community 10|Community 10]]
- [[_COMMUNITY_Community 11|Community 11]]
- [[_COMMUNITY_Community 12|Community 12]]
- [[_COMMUNITY_Community 13|Community 13]]
- [[_COMMUNITY_Community 14|Community 14]]
- [[_COMMUNITY_Community 15|Community 15]]
- [[_COMMUNITY_Community 16|Community 16]]
- [[_COMMUNITY_Community 17|Community 17]]
- [[_COMMUNITY_Community 18|Community 18]]
- [[_COMMUNITY_Community 19|Community 19]]
- [[_COMMUNITY_Community 20|Community 20]]
- [[_COMMUNITY_Community 21|Community 21]]
- [[_COMMUNITY_Community 22|Community 22]]
- [[_COMMUNITY_Community 23|Community 23]]
- [[_COMMUNITY_Community 24|Community 24]]
- [[_COMMUNITY_Community 25|Community 25]]
- [[_COMMUNITY_Community 26|Community 26]]
- [[_COMMUNITY_Community 27|Community 27]]
- [[_COMMUNITY_Community 28|Community 28]]

## God Nodes (most connected - your core abstractions)
1. `useLocalStorage()` - 17 edges
2. `formatCurrency()` - 7 edges
3. `GroceryList()` - 4 edges
4. `InvoiceGenerator()` - 4 edges
5. `BudgetPlanner()` - 3 edges
6. `ExpenseTracker()` - 3 edges
7. `BillSplitter()` - 3 edges
8. `downloadBlob()` - 3 edges
9. `uid()` - 3 edges
10. `Sidebar()` - 2 edges

## Surprising Connections (you probably didn't know these)
- `TodoList()` --calls--> `useLocalStorage()`  [INFERRED]
  C:\Users\HP\OneDrive\Desktop\tools\src\tools\daily\TodoList.jsx → C:\Users\HP\OneDrive\Desktop\tools\src\hooks\useLocalStorage.js
- `ProfitLoss()` --calls--> `useLocalStorage()`  [INFERRED]
  C:\Users\HP\OneDrive\Desktop\tools\src\tools\finance\ProfitLoss.jsx → C:\Users\HP\OneDrive\Desktop\tools\src\hooks\useLocalStorage.js
- `SavingsGoal()` --calls--> `useLocalStorage()`  [INFERRED]
  C:\Users\HP\OneDrive\Desktop\tools\src\tools\finance\SavingsGoal.jsx → C:\Users\HP\OneDrive\Desktop\tools\src\hooks\useLocalStorage.js
- `HabitTracker()` --calls--> `useLocalStorage()`  [INFERRED]
  C:\Users\HP\OneDrive\Desktop\tools\src\tools\health\HabitTracker.jsx → C:\Users\HP\OneDrive\Desktop\tools\src\hooks\useLocalStorage.js
- `SleepTracker()` --calls--> `useLocalStorage()`  [INFERRED]
  C:\Users\HP\OneDrive\Desktop\tools\src\tools\health\SleepTracker.jsx → C:\Users\HP\OneDrive\Desktop\tools\src\hooks\useLocalStorage.js

## Communities

### Community 0 - "Community 0"
Cohesion: 0.22
Nodes (5): BillSplitter(), BudgetPlanner(), EMICalculator(), ExpenseTracker(), formatCurrency()

### Community 1 - "Community 1"
Cohesion: 0.4
Nodes (2): Sidebar(), useTheme()

### Community 2 - "Community 2"
Cohesion: 0.4
Nodes (3): uid(), GroceryList(), InvoiceGenerator()

### Community 3 - "Community 3"
Cohesion: 0.6
Nodes (3): downloadBlob(), exportCSV(), exportText()

### Community 4 - "Community 4"
Cohesion: 0.5
Nodes (2): RoutinePlanner(), useLocalStorage()

### Community 5 - "Community 5"
Cohesion: 0.67
Nodes (0): 

### Community 6 - "Community 6"
Cohesion: 0.67
Nodes (0): 

### Community 7 - "Community 7"
Cohesion: 1.0
Nodes (0): 

### Community 8 - "Community 8"
Cohesion: 1.0
Nodes (0): 

### Community 9 - "Community 9"
Cohesion: 1.0
Nodes (1): KanbanBoard()

### Community 10 - "Community 10"
Cohesion: 1.0
Nodes (1): TodoList()

### Community 11 - "Community 11"
Cohesion: 1.0
Nodes (1): HabitTracker()

### Community 12 - "Community 12"
Cohesion: 1.0
Nodes (1): ResumeBuilder()

### Community 13 - "Community 13"
Cohesion: 1.0
Nodes (1): WaterTracker()

### Community 14 - "Community 14"
Cohesion: 1.0
Nodes (1): SavingsGoal()

### Community 15 - "Community 15"
Cohesion: 1.0
Nodes (1): TimeTracker()

### Community 16 - "Community 16"
Cohesion: 1.0
Nodes (1): SleepTracker()

### Community 17 - "Community 17"
Cohesion: 1.0
Nodes (0): 

### Community 18 - "Community 18"
Cohesion: 1.0
Nodes (1): ProfitLoss()

### Community 19 - "Community 19"
Cohesion: 1.0
Nodes (0): 

### Community 20 - "Community 20"
Cohesion: 1.0
Nodes (0): 

### Community 21 - "Community 21"
Cohesion: 1.0
Nodes (0): 

### Community 22 - "Community 22"
Cohesion: 1.0
Nodes (0): 

### Community 23 - "Community 23"
Cohesion: 1.0
Nodes (0): 

### Community 24 - "Community 24"
Cohesion: 1.0
Nodes (1): NotesApp()

### Community 25 - "Community 25"
Cohesion: 1.0
Nodes (0): 

### Community 26 - "Community 26"
Cohesion: 1.0
Nodes (0): 

### Community 27 - "Community 27"
Cohesion: 1.0
Nodes (0): 

### Community 28 - "Community 28"
Cohesion: 1.0
Nodes (0): 

## Knowledge Gaps
- **Thin community `Community 7`** (2 nodes): `Dashboard.jsx`, `Dashboard()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 8`** (2 nodes): `Header.jsx`, `Header()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 9`** (2 nodes): `KanbanBoard.jsx`, `KanbanBoard()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 10`** (2 nodes): `TodoList.jsx`, `TodoList()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 11`** (2 nodes): `HabitTracker.jsx`, `HabitTracker()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 12`** (2 nodes): `ResumeBuilder.jsx`, `ResumeBuilder()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 13`** (2 nodes): `WaterTracker.jsx`, `WaterTracker()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 14`** (2 nodes): `SavingsGoal.jsx`, `SavingsGoal()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 15`** (2 nodes): `TimeTracker.jsx`, `TimeTracker()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 16`** (2 nodes): `SleepTracker.jsx`, `SleepTracker()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 17`** (2 nodes): `CurrencyConverter.jsx`, `CurrencyConverter()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 18`** (2 nodes): `ProfitLoss.jsx`, `ProfitLoss()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 19`** (2 nodes): `BMICalorie()`, `BMICalorie.jsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 20`** (2 nodes): `Graphify.jsx`, `Graphify()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 21`** (2 nodes): `ImageCompressor.jsx`, `ImageCompressor()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 22`** (2 nodes): `ImageToPDF.jsx`, `ImageToPDF()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 23`** (2 nodes): `OCRTool.jsx`, `OCRTool()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 24`** (2 nodes): `NotesApp.jsx`, `NotesApp()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 25`** (1 nodes): `eslint.config.js`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 26`** (1 nodes): `vite.config.js`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 27`** (1 nodes): `main.jsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 28`** (1 nodes): `tools.js`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useLocalStorage()` connect `Community 4` to `Community 0`, `Community 2`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 18`, `Community 24`?**
  _High betweenness centrality (0.267) - this node is a cross-community bridge._
- **Why does `formatCurrency()` connect `Community 0` to `Community 2`, `Community 3`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._
- **Why does `GroceryList()` connect `Community 2` to `Community 0`, `Community 4`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Are the 16 inferred relationships involving `useLocalStorage()` (e.g. with `BudgetPlanner()` and `ExpenseTracker()`) actually correct?**
  _`useLocalStorage()` has 16 INFERRED edges - model-reasoned connections that need verification._
- **Are the 6 inferred relationships involving `formatCurrency()` (e.g. with `BudgetPlanner()` and `ExpenseTracker()`) actually correct?**
  _`formatCurrency()` has 6 INFERRED edges - model-reasoned connections that need verification._
- **Are the 3 inferred relationships involving `GroceryList()` (e.g. with `useLocalStorage()` and `uid()`) actually correct?**
  _`GroceryList()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Are the 3 inferred relationships involving `InvoiceGenerator()` (e.g. with `useLocalStorage()` and `uid()`) actually correct?**
  _`InvoiceGenerator()` has 3 INFERRED edges - model-reasoned connections that need verification._