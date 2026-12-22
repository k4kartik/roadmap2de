// All content lives here. Edit this file to change the roadmap.
const PHASES = [
{
"name": "Foundations: Advanced SQL + Python",
"desc": "Turn PL/SQL strength into interview-grade SQL and learn Python for data.",
"tags": [
"SQL",
"Python",
"Git",
"Linux",
"DSA"
]
},
{
"name": "Data Modeling & Warehousing",
"desc": "Dimensional modeling, ETL/ELT patterns, Snowflake/BigQuery, dbt.",
"tags": [
"Kimball",
"Snowflake",
"dbt",
"DSA"
]
},
{
"name": "Spark & Lakehouse",
"desc": "Process large data with PySpark, tune it and build on Delta Lake.",
"tags": [
"PySpark",
"Delta",
"Databricks",
"DSA"
]
},
{
"name": "Orchestration, Cloud & Streaming",
"desc": "Schedule, deploy and stream pipelines.",
"tags": [
"Airflow",
"Cloud",
"CI/CD",
"Kafka",
"DSA"
]
},
{
"name": "Projects & System Design",
"desc": "Finish the portfolio and practise data system design.",
"tags": [
"Projects",
"Design",
"DSA"
]
},
{
"name": "Interview & Offer",
"desc": "Drill, apply, interview and negotiate.",
"tags": [
"Resume",
"Mocks",
"Negotiation"
]
}
];
const WEEKS = [
{
"n": 1,
"phase": 0,
"title": "Advanced SQL I — window functions & CTEs",
"dsa": "Big-O, arrays",
"topics": [
"ROW_NUMBER/RANK/DENSE_RANK, LAG/LEAD",
"Running totals, moving averages",
"Recursive CTEs, PIVOT/UNPIVOT",
"ANSI SQL vs Oracle dialect"
],
"hands": [
"Solve 25 LeetCode SQL 50 problems",
"Port 5 Oracle queries to PostgreSQL"
],
"mat": [
"sql50",
"mode",
"pg"
]
},
{
"n": 2,
"phase": 0,
"title": "Advanced SQL II — optimisation & interview patterns",
"dsa": "Arrays, hashing",
"topics": [
"Read execution plans; tune 3 slow queries",
"Gaps-and-islands, sessionisation, MERGE",
"Rewrite 3 cursor loops as set-based SQL"
],
"hands": [
"Solve the remaining LeetCode SQL 50 problems",
"Write up tuning of 3 slow queries"
],
"mat": [
"sql50",
"luke",
"pg"
]
},
{
"n": 3,
"phase": 0,
"title": "Python for Data I",
"dsa": "Strings",
"topics": [
"Types, functions, collections, comprehensions",
"Files, exceptions, virtual environments",
"Write 10 small scripts"
],
"hands": [
"CSV cleaning script"
],
"mat": [
"cs50p",
"pytut"
]
},
{
"n": 4,
"phase": 0,
"title": "Python for Data II + Git/Linux",
"dsa": "Hashing, strings",
"topics": [
"pandas joins and group-by; load a REST API to PostgreSQL",
"Git branches, pull requests, Linux shell",
"Project 1: publish the tested loader"
],
"hands": [
"Project 1: API to Postgres loader"
],
"mat": [
"pandas",
"missing",
"progit"
]
},
{
"n": 5,
"phase": 1,
"title": "Data Warehousing Concepts",
"dsa": "Stack",
"topics": [
"Grain, facts, dimensions",
"Star vs snowflake",
"Model a retail or banking domain"
],
"hands": [
"ER diagram + DDL"
],
"mat": [
"kimball"
]
},
{
"n": 6,
"phase": 1,
"title": "Cloud Warehouse",
"dsa": "Stack",
"topics": [
"Try Snowflake or BigQuery",
"Implement SCD type 1 and 2 with MERGE",
"Partitioning, clustering and cost control"
],
"hands": [
"SCD2 warehouse model"
],
"mat": [
"snow",
"kimball"
]
},
{
"n": 7,
"phase": 1,
"title": "dbt (Analytics Engineering)",
"dsa": "Binary search",
"topics": [
"Models, sources and tests",
"Incremental models and snapshots",
"Documentation and lineage"
],
"hands": [
"dbt project"
],
"mat": [
"dbtlearn",
"dbtdocs"
]
},
{
"n": 8,
"phase": 1,
"title": "Project 2 + Revision",
"dsa": "Two pointers, sliding window",
"topics": [
"Warehouse + dbt project on a public dataset",
"README with model diagram",
"Revise SQL, Python and modeling"
],
"hands": [
"Project 2: analytics warehouse"
],
"mat": [
"zoom",
"dbtdocs"
]
},
{
"n": 9,
"phase": 2,
"title": "Spark Fundamentals",
"dsa": "Binary search",
"topics": [
"Driver, executors, jobs, stages, tasks",
"DataFrame reads, filters, joins",
"Lazy evaluation and actions"
],
"hands": [
"First PySpark job"
],
"mat": [
"spark",
"sbe"
]
},
{
"n": 10,
"phase": 2,
"title": "PySpark DataFrames & Spark SQL",
"dsa": "Linked lists",
"topics": [
"Window functions in PySpark",
"Explode and nested JSON",
"Port one PL/SQL package to PySpark"
],
"hands": [
"PL/SQL to PySpark port"
],
"mat": [
"pyspark",
"sbe"
]
},
{
"n": 11,
"phase": 2,
"title": "Spark Internals & Optimization",
"dsa": "Linked lists",
"topics": [
"Shuffle, skew, broadcast joins",
"Partitioning, caching, AQE",
"Read the Spark UI"
],
"hands": [
"Before/after tuning notes"
],
"mat": [
"sparktune",
"lspark"
]
},
{
"n": 12,
"phase": 2,
"title": "Delta Lake & Lakehouse",
"dsa": "Trees",
"topics": [
"MERGE, time travel, OPTIMIZE",
"Incremental loads with Auto Loader",
"Unity Catalog basics"
],
"hands": [
"Medallion pipeline"
],
"mat": [
"delta",
"dbx"
]
},
{
"n": 13,
"phase": 3,
"title": "Airflow + Databricks Workflows",
"dsa": "Trees, BFS/DFS",
"topics": [
"DAGs, operators, scheduling",
"Retries, backfills, idempotency",
"Schedule project 3"
],
"hands": [
"Orchestrated pipeline",
"Start applying (10 per week) and confirm your notice-period and buyout terms"
],
"mat": [
"airflow",
"astro"
]
},
{
"n": 14,
"phase": 3,
"title": "Cloud basics (choose one: Azure or AWS)",
"dsa": "Heaps",
"topics": [
"Object storage, IAM, networking basics",
"Managed Spark and orchestration services",
"Set a budget alert first"
],
"hands": [
"Pipeline running in cloud"
],
"mat": [
"mslearn",
"aws",
"terraform"
]
},
{
"n": 15,
"phase": 3,
"title": "Cloud data platform + CI/CD",
"dsa": "Graphs",
"topics": [
"Secrets and environments",
"GitHub Actions for tests and deploy",
"Monitoring and cost control"
],
"hands": [
"CI/CD on a repo"
],
"mat": [
"zoom",
"terraform"
]
},
{
"n": 16,
"phase": 3,
"title": "Kafka fundamentals",
"dsa": "Graphs",
"topics": [
"Topics, partitions, consumer groups",
"Offsets and delivery semantics",
"Write a producer and consumer"
],
"hands": [
"Kafka demo"
],
"mat": [
"kafka",
"zoom"
]
},
{
"n": 17,
"phase": 3,
"title": "Structured Streaming",
"dsa": "Intervals",
"topics": [
"Triggers, checkpoints, output modes",
"Watermarks and late data",
"Stream Kafka into Delta"
],
"hands": [
"Streaming pipeline",
"Take first mock interview; keep applying"
],
"mat": [
"spark",
"kafka"
]
},
{
"n": 18,
"phase": 4,
"title": "Project 3: batch lakehouse",
"dsa": "Trees",
"topics": [
"Ingest, transform, serve a public dataset",
"Data quality checks",
"README with architecture diagram"
],
"hands": [
"Project 3 published"
],
"mat": [
"zoom",
"delta"
]
},
{
"n": 19,
"phase": 4,
"title": "Project 4: streaming pipeline",
"dsa": "Intervals",
"topics": [
"End-to-end streaming use case",
"Failure and replay handling",
"README and demo video"
],
"hands": [
"Project 4 published"
],
"mat": [
"kafka",
"delta"
]
},
{
"n": 20,
"phase": 4,
"title": "Project polish",
"dsa": "Intervals",
"topics": [
"Data quality checks and monitoring",
"Architecture diagrams for all 4 projects",
"Record short demos"
],
"hands": [
"4 projects presentable"
],
"mat": [
"airflow",
"dbtdocs"
]
},
{
"n": 21,
"phase": 4,
"title": "Data system design",
"dsa": "Review weak topics",
"topics": [
"Batch vs streaming trade-offs",
"Design 3 systems on paper",
"Capacity estimates"
],
"hands": [
"3 design docs"
],
"mat": [
"bigbook"
]
},
{
"n": 22,
"phase": 5,
"title": "Certification (optional)",
"dsa": "Mixed practice",
"topics": [
"Read the current official exam guide",
"Two timed mock exams",
"Book the exam only if mocks pass comfortably"
],
"hands": [
"Exam decision"
],
"mat": [
"cert",
"dbx"
]
},
{
"n": 23,
"phase": 5,
"title": "Resume and profile",
"dsa": "Mixed practice",
"topics": [
"Rewrite bullets with measured impact",
"Update LinkedIn and job-portal headline",
"Pin your projects on GitHub"
],
"hands": [
"Final resume"
],
"mat": [
"neet"
]
},
{
"n": 24,
"phase": 5,
"title": "SQL + Spark interview drill",
"dsa": "Timed sets",
"topics": [
"25 SQL problems, timed",
"Explain 20 Spark questions aloud",
"Two mock interviews"
],
"hands": [
"Weak-area list"
],
"mat": [
"sql50",
"strata"
]
},
{
"n": 25,
"phase": 5,
"title": "Design + behavioural drill",
"dsa": "Timed sets",
"topics": [
"Two system design mocks",
"Six STAR stories",
"Explain your projects in 3 minutes each"
],
"hands": [
"Story bank"
],
"mat": [
"bigbook",
"neet"
]
},
{
"n": 26,
"phase": 5,
"title": "Interviews and negotiation",
"dsa": "Light revision",
"topics": [
"Track every application",
"Get competing offers where possible",
"Negotiate fixed pay, then decide"
],
"hands": [
"Offer"
],
"mat": [
"lc75",
"strata"
]
}
];
const RESOURCES = [
{
"id": "zoom",
"type": "Course",
"title": "DataTalksClub Data Engineering Zoomcamp (free)",
"url": "https://datatalks.club/courses/de-zoomcamp"
},
{
"id": "cs50p",
"type": "Course",
"title": "Harvard CS50P — Python (free)",
"url": "https://cs50.harvard.edu/python/"
},
{
"id": "missing",
"type": "Course",
"title": "MIT Missing Semester (shell, git)",
"url": "https://missing.csail.mit.edu/"
},
{
"id": "snow",
"type": "Course",
"title": "Snowflake Quickstarts",
"url": "https://quickstarts.snowflake.com/"
},
{
"id": "dbtlearn",
"type": "Course",
"title": "dbt Learn — free courses",
"url": "https://learn.getdbt.com/"
},
{
"id": "dbx",
"type": "Course",
"title": "Databricks training",
"url": "https://www.databricks.com/learn/training/home"
},
{
"id": "mslearn",
"type": "Course",
"title": "Microsoft Learn training",
"url": "https://learn.microsoft.com/training/"
},
{
"id": "aws",
"type": "Course",
"title": "AWS Skill Builder",
"url": "https://skillbuilder.aws/"
},
{
"id": "astro",
"type": "Course",
"title": "Astronomer Academy (Airflow)",
"url": "https://academy.astronomer.io/"
},
{
"id": "sql50",
"type": "Practice",
"title": "LeetCode SQL 50 Study Plan",
"url": "https://leetcode.com/studyplan/top-sql-50/"
},
{
"id": "strata",
"type": "Practice",
"title": "StrataScratch SQL & Python questions",
"url": "https://www.stratascratch.com/"
},
{
"id": "neet",
"type": "Practice",
"title": "NeetCode — DSA roadmap",
"url": "https://neetcode.io/roadmap"
},
{
"id": "lc75",
"type": "Practice",
"title": "LeetCode 75 Study Plan",
"url": "https://leetcode.com/studyplan/leetcode-75/"
},
{
"id": "mode",
"type": "Tutorial",
"title": "Mode Advanced SQL Tutorial",
"url": "https://mode.com/sql-tutorial/"
},
{
"id": "sbe",
"type": "Tutorial",
"title": "Spark By Examples",
"url": "https://sparkbyexamples.com/"
},
{
"id": "terraform",
"type": "Tutorial",
"title": "Terraform tutorials (HashiCorp)",
"url": "https://developer.hashicorp.com/terraform/tutorials"
},
{
"id": "pg",
"type": "Tutorial",
"title": "PostgreSQL Tutorial",
"url": "https://www.postgresql.org/docs/current/tutorial.html"
},
{
"id": "",
"type": "YouTube",
"title": "techTFQ",
"url": "https://www.youtube.com/@techTFQ"
},
{
"id": "",
"type": "YouTube",
"title": "DataTalksClub",
"url": "https://www.youtube.com/@DataTalksClub"
},
{
"id": "",
"type": "YouTube",
"title": "Darshil Parmar",
"url": "https://www.youtube.com/@DarshilParmar"
},
{
"id": "",
"type": "YouTube",
"title": "freeCodeCamp",
"url": "https://www.youtube.com/@freecodecamp"
},
{
"id": "",
"type": "YouTube",
"title": "Databricks",
"url": "https://www.youtube.com/@Databricks"
},
{
"id": "",
"type": "YouTube",
"title": "NeetCode",
"url": "https://www.youtube.com/@NeetCode"
},
{
"id": "pytut",
"type": "Docs",
"title": "Python tutorial",
"url": "https://docs.python.org/3/tutorial/"
},
{
"id": "pandas",
"type": "Docs",
"title": "pandas documentation",
"url": "https://pandas.pydata.org/docs/"
},
{
"id": "spark",
"type": "Docs",
"title": "Spark SQL and DataFrames guide",
"url": "https://spark.apache.org/docs/latest/sql-programming-guide.html"
},
{
"id": "sparktune",
"type": "Docs",
"title": "Spark SQL performance tuning",
"url": "https://spark.apache.org/docs/latest/sql-performance-tuning.html"
},
{
"id": "pyspark",
"type": "Docs",
"title": "PySpark API reference",
"url": "https://spark.apache.org/docs/latest/api/python/"
},
{
"id": "delta",
"type": "Docs",
"title": "Delta Lake docs",
"url": "https://docs.delta.io/"
},
{
"id": "",
"type": "Docs",
"title": "Databricks docs",
"url": "https://docs.databricks.com/"
},
{
"id": "airflow",
"type": "Docs",
"title": "Apache Airflow docs",
"url": "https://airflow.apache.org/docs/"
},
{
"id": "dbtdocs",
"type": "Docs",
"title": "dbt docs",
"url": "https://docs.getdbt.com/"
},
{
"id": "kafka",
"type": "Docs",
"title": "Apache Kafka docs",
"url": "https://kafka.apache.org/documentation/"
},
{
"id": "",
"type": "Docs",
"title": "Snowflake docs",
"url": "https://docs.snowflake.com/"
},
{
"id": "",
"type": "Docs",
"title": "Docker get started",
"url": "https://docs.docker.com/get-started/"
},
{
"id": "kimball",
"type": "Docs",
"title": "Kimball dimensional modeling techniques",
"url": "https://www.kimballgroup.com/data-warehousing-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/"
},
{
"id": "luke",
"type": "Docs",
"title": "Use The Index, Luke",
"url": "https://use-the-index-luke.com/"
},
{
"id": "cert",
"type": "Docs",
"title": "Databricks DE Associate exam guide (May 2026)",
"url": "https://www.databricks.com/sites/default/files/2026-05/databricks-certified-data-engineer-associate-exam-guide-may-2026.pdf"
},
{
"id": "lspark",
"type": "Free PDF",
"title": "Learning Spark, 2nd ed. (Databricks, email form)",
"url": "https://pages.databricks.com/202003-US-EB-Learning-Spark-2nd-Edition_01_Downloadpage.html"
},
{
"id": "bigbook",
"type": "Free PDF",
"title": "The Big Book of Data Engineering (Databricks, email form)",
"url": "https://www.databricks.com/resources/ebook/big-book-data-engineering-2nd-edition-form"
},
{
"id": "",
"type": "Free PDF",
"title": "Think Python (Green Tea Press)",
"url": "https://greenteapress.com/wp/think-python/"
},
{
"id": "progit",
"type": "Free PDF",
"title": "Pro Git book",
"url": "https://git-scm.com/book/en/v2"
},
{
"id": "",
"type": "Free PDF",
"title": "PostgreSQL manuals",
"url": "https://www.postgresql.org/docs/"
}
];
const SHEETS = [
{
"id": "sql",
"title": "SQL Interview Patterns",
"type": "code",
"body": "TOP-N PER GROUP: SELECT * FROM (SELECT t.*, ROW_NUMBER() OVER(PARTITION BY dept ORDER BY sal DESC) rn FROM emp t) x WHERE rn<=3;\nRUNNING TOTAL:   SUM(amt) OVER(PARTITION BY cust ORDER BY dt ROWS UNBOUNDED PRECEDING)\nPREV/NEXT:       LAG(val) OVER(ORDER BY dt), LEAD(...)\nGAPS & ISLANDS:  grp = dt - ROW_NUMBER() OVER(PARTITION BY id ORDER BY dt) → GROUP BY id, grp\nDEDUP:           ROW_NUMBER() OVER(PARTITION BY key ORDER BY updated_at DESC) = 1\nSCD2:            close current row (end_date, is_current='N') + insert new version\nMEDIAN:          PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY x)\nOracle → ANSI:   NVL→COALESCE, DECODE→CASE, ROWNUM→LIMIT/FETCH FIRST, (+)→LEFT JOIN, SYSDATE→CURRENT_TIMESTAMP"
},
{
"id": "map",
"title": "PL/SQL → Data Engineering Mapping",
"type": "code",
"body": "PL/SQL package / proc     → Python module / PySpark job / dbt model\nDBMS_SCHEDULER / cron     → Airflow DAG / ADF trigger / Databricks Workflow\nBULK COLLECT / FORALL     → Spark distributed DataFrame ops\nExplain plan / AWR        → Spark UI, DAG, Query Profile (Snowflake)\nPartitioned tables        → Partitioned Parquet/Delta (partitionBy, Z-ORDER)\nGather stats              → ANALYZE / AQE statistics\nMERGE                     → Delta MERGE / dbt incremental / Snowflake MERGE\nGoldenGate / CDC          → Debezium + Kafka, ADF CDC, Delta Change Data Feed\nMaterialised views        → dbt models (table/incremental), Gold layer"
},
{
"id": "spark",
"title": "Spark Essentials",
"type": "code",
"body": "Transformations (lazy): select, filter, withColumn, join, groupBy | Actions: count, show, collect, write\nNarrow (no shuffle): map, filter | Wide (shuffle): groupBy, join, distinct, repartition\nJob → Stages (split at shuffle) → Tasks (1 per partition)\nrepartition(n): full shuffle, up/down | coalesce(n): merges partitions, no full shuffle, only reduce\nSmall dim table: broadcast(df) join | Skew: salting, AQE skewJoin\nspark.sql.shuffle.partitions defaults to 200; AQE can coalesce them\nCache only what you reuse, then unpersist"
},
{
"id": "model",
"title": "Data Modeling",
"type": "list",
"body": [
"State the grain first: one row means what?",
"Facts hold measures; dimensions hold context",
"Additive (sales), semi-additive (balance), non-additive (ratio)",
"SCD1 overwrites; SCD2 adds a row with valid_from, valid_to, is_current",
"Surrogate keys protect you from source key changes",
"Star: simple and fast. Snowflake: normalised dimensions",
"OLTP: normalise for writes. OLAP: denormalise for reads",
"Medallion: bronze raw, silver cleaned, gold business-ready",
"Conformed dimensions are shared across fact tables"
]
},
{
"id": "sd",
"title": "System Design",
"type": "list",
"body": [
"1. Clarify: consumers, latency, volume, retention, accuracy",
"2. Estimate: events per second × size = daily volume",
"3. Sources → ingestion → storage → processing → serving",
"4. Batch unless a user needs seconds or minutes",
"5. Idempotency: MERGE on keys or overwrite partitions",
"6. Late and duplicate data: watermarks, dedup keys",
"7. Failures: retries, checkpoints, dead-letter queue, replay",
"8. Quality, lineage, access control, PII masking",
"9. Cost: partitioning, file compaction, autoscaling",
"Practise: clickstream analytics, CDC from Oracle to lakehouse, fraud alerts"
]
},
{
"id": "dsa",
"title": "DSA Patterns",
"type": "table",
"body": [
[
"Pattern",
"Use when",
"Typical time"
],
[
"Hash map",
"Lookups, counts, duplicates",
"O(n)"
],
[
"Two pointers",
"Sorted data, pairs",
"O(n) after sort"
],
[
"Sliding window",
"Contiguous subarray or substring",
"O(n)"
],
[
"Stack",
"Matching, next greater",
"O(n)"
],
[
"Binary search",
"Sorted or monotonic answer",
"O(log n)"
],
[
"BFS / DFS",
"Trees, graphs, dependencies",
"O(V+E)"
],
[
"Heap",
"Top K, streaming median",
"O(n log k)"
],
[
"Topological sort",
"DAG ordering (like Airflow)",
"O(V+E)"
],
[
"Intervals",
"Overlaps and merges",
"O(n log n)"
]
]
},
{
"id": "qb",
"title": "Interview Q-bank",
"type": "qa",
"body": [
[
"RANK vs DENSE_RANK vs ROW_NUMBER?",
"ROW_NUMBER is unique; RANK leaves gaps after ties; DENSE_RANK does not."
],
[
"WHERE vs HAVING?",
"WHERE filters rows before grouping; HAVING filters groups."
],
[
"How do you remove duplicates?",
"ROW_NUMBER over the business key, keep rn = 1."
],
[
"Transformation vs action?",
"Transformations are lazy plans; actions run them."
],
[
"What causes a shuffle?",
"Wide operations that regroup data by key, such as joins and aggregations."
],
[
"How do you handle skew?",
"Confirm in Spark UI, then use AQE, broadcast or salting."
],
[
"Parquet vs CSV?",
"Parquet is columnar, typed and compressed, so it reads only needed columns."
],
[
"What is idempotency?",
"Re-running a job gives the same result without duplicates."
],
[
"ETL vs ELT?",
"ELT loads raw data first and transforms inside the warehouse or lakehouse."
],
[
"Kafka ordering guarantee?",
"Order holds within a partition, not across a topic."
],
[
"What is a watermark?",
"A bound on how late data may arrive before state is dropped."
],
[
"Why move from PL/SQL to DE?",
"Answer with your own story: a problem you solved, then what you built to learn scale."
]
]
}
];
const DSA = [
[
"Arrays and hashing",
1,
[
"two-sum:Two Sum",
"contains-duplicate:Contains Duplicate",
"valid-anagram:Valid Anagram",
"group-anagrams:Group Anagrams",
"top-k-frequent-elements:Top K Frequent Elements"
]
],
[
"Two pointers",
5,
[
"valid-palindrome:Valid Palindrome",
"3sum:3Sum",
"container-with-most-water:Container With Most Water"
]
],
[
"Sliding window",
6,
[
"best-time-to-buy-and-sell-stock:Best Time to Buy and Sell Stock",
"longest-substring-without-repeating-characters:Longest Substring Without Repeating Characters"
]
],
[
"Stack",
7,
[
"valid-parentheses:Valid Parentheses",
"daily-temperatures:Daily Temperatures"
]
],
[
"Binary search",
8,
[
"binary-search:Binary Search",
"search-in-rotated-sorted-array:Search in Rotated Sorted Array"
]
],
[
"Linked lists",
10,
[
"reverse-linked-list:Reverse Linked List",
"merge-two-sorted-lists:Merge Two Sorted Lists"
]
],
[
"Trees",
12,
[
"maximum-depth-of-binary-tree:Maximum Depth of Binary Tree",
"binary-tree-level-order-traversal:Level Order Traversal",
"validate-binary-search-tree:Validate BST"
]
],
[
"Heaps",
15,
[
"kth-largest-element-in-an-array:Kth Largest Element",
"merge-k-sorted-lists:Merge k Sorted Lists"
]
],
[
"Graphs",
17,
[
"number-of-islands:Number of Islands",
"course-schedule:Course Schedule"
]
],
[
"Intervals",
19,
[
"merge-intervals:Merge Intervals",
"insert-interval:Insert Interval"
]
]
];
const CAREER = [
[
"🎯 Target roles",
[
"Data Engineer / Sr. Data Engineer",
"ETL / Big Data Engineer",
"Azure / AWS Data Engineer",
"Analytics Engineer (dbt + SQL)"
]
],
[
"📄 Resume",
[
"Title: “Data Engineer (Oracle, Python, Spark, Cloud)”, once you can defend each",
"Quantify with your real numbers, e.g. “Tuned batch SQL from 40 min → 3 min”",
"Top 4 GitHub projects with architecture diagrams",
"1 page if under 6 years, ATS-friendly keywords"
]
],
[
"📣 Visibility",
[
"Naukri: update daily 9–10 AM, all DE keywords",
"LinkedIn: “Open to work” (recruiters only), weekly post",
"Referrals: 5 messages a day to DEs at target firms",
"Instahyre, Cutshort, Wellfound, Hirist"
]
],
[
"💰 Negotiation",
[
"Never reveal expected CTC first; ask for the band",
"Aim to hold 2+ offers before countering",
"Quote 18–20 LPA citing cloud + Spark (and a certification only if earned)",
"Ask for a joining bonus to cover notice buyout"
]
],
[
"🏢 Companies to check",
[
"Product: Swiggy, Zomato, PhonePe, Meesho, Razorpay",
"GCCs: Walmart, Target, Lowe's, JPMC, Maersk, Tesco",
"Consulting: Deloitte, EY, Tiger Analytics, Fractal, LatentView",
"Filter for Noida / Gurugram openings"
]
],
[
"🧠 Interview rounds",
[
"SQL (window functions, CTEs, optimisation)",
"Python / DSA easy–medium",
"Spark internals and PySpark coding",
"Data modeling + pipeline design",
"Behavioural and project walk-through"
]
]
];
const REALITY = [
[
"Is 18 LPA realistic?",
[
"It is a stretch target, not a typical offer. It depends heavily on total experience and employer type.",
"AmbitionBox figures quoted by Masai (2026): about 11.3–12.5 LPA at 3–6 years and 17.5–19.4 LPA at 6–9 years.",
"Product companies and global capability centres tend to pay more than IT services firms.",
"Set three numbers before interviewing: walk-away, target, and opening ask."
]
],
[
"Timeline and notice period",
[
"Apply from week 14, not week 26. A 90-day notice period is about 13 weeks.",
"Ask recruiters early whether they accept your notice period or fund a buyout.",
"Do not resign without a written offer you have accepted."
]
],
[
"Scripts",
[
"Budget: “What is the range budgeted for this role?”",
"Counter: “Based on the scope and market data, I'm looking for ₹X fixed. Is there room to get there?”",
"Competing offer: “I have another offer at ₹Y. I prefer this role; can you match it?” Say this only if true."
]
]
];
// SQL and PL/SQL from zero, for readers not yet ready for week 1.
const BASICS = [
{level:"Beginner",title:"Databases and your first queries",topics:["Tables, rows, columns, data types","Primary and foreign keys","SELECT, WHERE, ORDER BY, DISTINCT"],practice:"Write 20 queries on a sample HR schema",code:"SELECT first_name, salary\nFROM employees\nWHERE salary > 5000\nORDER BY salary DESC;"},
{level:"Beginner",title:"Functions and NULLs",topics:["String, number and date functions","NVL, COALESCE, CASE","Conversion: TO_CHAR, TO_DATE"],practice:"Build a formatted employee report",code:"SELECT UPPER(last_name),\n       NVL(commission_pct, 0),\n       TO_CHAR(hire_date, 'DD-Mon-YYYY')\nFROM employees;"},
{level:"Beginner",title:"Grouping and joins",topics:["COUNT, SUM, AVG, MIN, MAX","GROUP BY and HAVING","Inner, outer, self and cross joins"],practice:"Answer 15 reporting questions using joins",code:"SELECT d.department_name, COUNT(*)\nFROM employees e\nJOIN departments d ON d.department_id = e.department_id\nGROUP BY d.department_name\nHAVING COUNT(*) > 5;"},
{level:"Intermediate",title:"Subqueries, sets and data changes",topics:["Correlated subqueries, EXISTS","UNION, INTERSECT, MINUS","INSERT, UPDATE, DELETE, MERGE, COMMIT, ROLLBACK","CREATE, ALTER, constraints, views, sequences"],practice:"Design and load a small library schema",code:"SELECT last_name FROM employees e\nWHERE salary > (SELECT AVG(salary) FROM employees\n                WHERE department_id = e.department_id);"},
{level:"Intermediate",title:"PL/SQL fundamentals",topics:["Blocks, variables, %TYPE, %ROWTYPE","IF, CASE, loops","Implicit and explicit cursors","Exception handling"],practice:"Write 10 blocks with error handling",code:"DECLARE\n  v_sal employees.salary%TYPE;\nBEGIN\n  SELECT salary INTO v_sal FROM employees WHERE employee_id = 100;\n  DBMS_OUTPUT.PUT_LINE(v_sal);\nEXCEPTION\n  WHEN NO_DATA_FOUND THEN DBMS_OUTPUT.PUT_LINE('Not found');\nEND;\n/"},
{level:"Intermediate",title:"Procedures, functions, packages, triggers",topics:["IN, OUT, IN OUT parameters","Package spec and body","Triggers and when to avoid them"],practice:"Build a payroll package",code:"CREATE OR REPLACE PROCEDURE raise_salary(\n  p_id NUMBER, p_pct NUMBER) IS\nBEGIN\n  UPDATE employees SET salary = salary * (1 + p_pct/100)\n  WHERE employee_id = p_id;\nEND;\n/"},
{level:"Advanced",title:"Bulk processing and dynamic SQL",topics:["Collections and records","BULK COLLECT with LIMIT, FORALL, SAVE EXCEPTIONS","EXECUTE IMMEDIATE with bind variables"],practice:"Compare row-by-row and bulk timings",code:"OPEN c;\nLOOP\n  FETCH c BULK COLLECT INTO l_ids LIMIT 500;\n  EXIT WHEN l_ids.COUNT = 0;\n  FORALL i IN 1..l_ids.COUNT\n    UPDATE orders SET status = 'DONE' WHERE id = l_ids(i);\nEND LOOP;\nCLOSE c;"},
{level:"Advanced",title:"Analytics and performance",topics:["CTEs and window functions","Indexes, partitioning, statistics","Execution plans and tuning","Normalisation and transactions"],practice:"Tune 3 slow queries, then start week 1 of the roadmap",code:"EXPLAIN PLAN FOR\nSELECT * FROM orders WHERE customer_id = 10;\n\nSELECT * FROM TABLE(DBMS_XPLAN.DISPLAY);"}
];
const BASICS_LINKS = [
["SQLBolt: interactive lessons","https://sqlbolt.com/"],
["Oracle FreeSQL: run Oracle SQL in the browser","https://freesql.com/"],
["Oracle Dev Gym: quizzes and workouts","https://devgym.oracle.com/"],
["Oracle SQL Language Reference","https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/"],
["Oracle PL/SQL Language Reference","https://docs.oracle.com/en/database/oracle/oracle-database/19/lnpls/"],
["Oracle Tutorial","https://www.oracletutorial.com/"]
];
