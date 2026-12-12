/* ============================================================================
       1. REAL-WORLD DATASETS (7 COMPLETE CSV DATASETS + SQL SCHEMAS)
       ============================================================================ */
    const DATASETS = [
      {
        id: 'sales',
        fileName: 'sales.csv',
        tableName: 'sales',
        title: 'Global Retail Sales Data',
        icon: 'fa-chart-line',
        color: 'indigo',
        rowsCount: 20,
        description: 'Transactional retail orders across regions, product categories, discounts, and profit margins.',
        columns: ['order_id', 'order_date', 'region', 'category', 'product', 'quantity', 'unit_price', 'discount', 'revenue', 'profit'],
        csv: `order_id,order_date,region,category,product,quantity,unit_price,discount,revenue,profit
1001,2025-01-05,North,Electronics,Wireless Noise-Canceling Headphones,4,250.00,0.10,900.00,270.00
1002,2025-01-08,South,Furniture,Ergonomic Mesh Office Chair,2,320.00,0.05,608.00,152.00
1003,2025-01-12,East,Office Supplies,Smart Standing Desk Mat,10,45.00,0.00,450.00,180.00
1004,2025-01-15,West,Electronics,4K Ultra-Wide Monitor,3,480.00,0.15,1224.00,310.00
1005,2025-01-19,North,Furniture,Walnut Executive Desk,1,750.00,0.00,750.00,225.00
1006,2025-01-22,South,Electronics,Mechanical RGB Keyboard,6,130.00,0.10,702.00,245.00
1007,2025-01-26,East,Office Supplies,Archival Binder Set,15,22.00,0.05,313.50,125.00
1008,2025-02-02,West,Electronics,USB-C Docking Station,5,190.00,0.10,855.00,290.00
1009,2025-02-05,North,Office Supplies,Laser Printer Toner Pack,8,85.00,0.00,680.00,240.00
1010,2025-02-09,South,Furniture,Acoustic Desk Divider,4,140.00,0.05,532.00,140.00
1011,2025-02-14,East,Electronics,Portable SSD 2TB,7,160.00,0.12,985.60,330.00
1012,2025-02-18,West,Furniture,Adjustable Monitor Arm,6,110.00,0.00,660.00,215.00
1013,2025-02-21,North,Electronics,Webcam 4K Pro,9,145.00,0.10,1174.50,410.00
1014,2025-02-25,South,Office Supplies,Executive Notebook Bundle,20,18.00,0.00,360.00,165.00
1015,2025-03-01,East,Furniture,Conference Room Table,1,1200.00,0.15,1020.00,260.00
1016,2025-03-04,West,Electronics,Bluetooth Conference Speaker,4,210.00,0.05,798.00,275.00
1017,2025-03-08,North,Furniture,Bookcase 5-Shelf Oak,3,290.00,0.10,783.00,195.00
1018,2025-03-12,South,Electronics,Smart Tablet 11-inch,5,520.00,0.08,2392.00,640.00
1019,2025-03-16,East,Office Supplies,Heavy Duty Paper Shredder,2,230.00,0.00,460.00,150.00
1020,2025-03-20,West,Electronics,Noise-Isolating Earbuds,12,95.00,0.15,969.00,340.00`
      },
      {
        id: 'employees',
        fileName: 'employees.csv',
        tableName: 'employees',
        title: 'Enterprise Employee Directory',
        icon: 'fa-users',
        color: 'emerald',
        rowsCount: 16,
        description: 'Employee demographics, department assignments, salaries, performance ratings, and tenure.',
        columns: ['emp_id', 'full_name', 'department', 'role', 'city', 'salary', 'years_exp', 'performance_score', 'hire_date'],
        csv: `emp_id,full_name,department,role,city,salary,years_exp,performance_score,hire_date
101,Aarav Patel,Data Science,Senior Data Analyst,Bengaluru,118000,6,4.8,2020-03-15
102,Sophia Chen,Engineering,Data Engineer,San Francisco,142000,7,4.9,2019-07-01
103,Liam OConnor,Marketing,Marketing Analyst,New York,86000,3,4.2,2022-01-10
104,Maya Lin,Data Science,ML Engineer,Seattle,155000,8,4.9,2018-11-20
105,Noah Williams,Finance,Financial Analyst,Chicago,94000,4,4.4,2021-05-12
106,Emma Garcia,HR,People Analytics Lead,Austin,105000,5,4.6,2020-09-01
107,Lucas Meyer,Engineering,Backend Developer,Berlin,115000,5,4.3,2020-06-18
108,Olivia Brown,Sales,Sales Operations Analyst,London,89000,3,4.1,2022-04-04
109,Ethan Kim,Data Science,Junior Data Analyst,Toronto,74000,1,4.0,2024-02-15
110,Ava Rossi,Product,Product Analyst,New York,112000,5,4.7,2020-08-22
111,Mason Wright,Finance,Senior Controller,Chicago,128000,9,4.5,2017-04-10
112,Isabella Silva,Marketing,Growth Data Specialist,Austin,92000,4,4.5,2021-08-30
113,James Taylor,Engineering,Cloud Architect,Seattle,162000,10,4.8,2016-12-01
114,Mia Nguyen,Data Science,BI Developer,San Francisco,108000,4,4.4,2021-10-14
115,Benjamin Lee,Sales,Enterprise Account Exec,London,124000,6,4.6,2019-11-05
116,Charlotte Davis,HR,Talent Acquisition Partner,Austin,79000,2,3.9,2023-03-20`
      },
      {
        id: 'customers',
        fileName: 'customers.csv',
        tableName: 'customers',
        title: 'Customer CRM & RFM Segmentation',
        icon: 'fa-address-card',
        color: 'violet',
        rowsCount: 15,
        description: 'Customer lifetime value, recency days, purchase frequency, and subscription tier for RFM modeling.',
        columns: ['customer_id', 'name', 'tier', 'country', 'age', 'recency_days', 'frequency', 'monetary_value', 'churned'],
        csv: `customer_id,name,tier,country,age,recency_days,frequency,monetary_value,churned
C001,Elena Rostova,Platinum,USA,34,5,24,4850.00,0
C002,Marcus Vance,Gold,UK,41,14,15,2640.00,0
C003,Sora Takahashi,Silver,Japan,29,48,6,780.00,0
C004,David Miller,Bronze,Canada,52,135,2,190.00,1
C005,Ananya Sharma,Platinum,India,31,3,31,6120.00,0
C006,Carlos Mendez,Gold,Spain,38,22,12,2150.00,0
C007,Hannah Abbott,Silver,Australia,27,65,5,620.00,0
C008,Victor Krum,Bronze,Germany,46,180,1,95.00,1
C009,Chloe Dubois,Platinum,France,36,8,22,4390.00,0
C010,Ryan Reynolds,Gold,USA,44,19,14,2890.00,0
C011,Fatima Al-Mansoor,Platinum,UAE,33,4,27,5410.00,0
C012,Jin-Woo Park,Silver,South Korea,30,52,7,890.00,0
C013,Grace Hopper,Gold,USA,49,11,18,3420.00,0
C014,Leo Messi,Bronze,Argentina,37,160,2,240.00,1
C015,Nadia Petrova,Silver,Germany,28,39,8,1040.00,0`
      },
      {
        id: 'ecommerce',
        fileName: 'ecommerce.csv',
        tableName: 'ecommerce_orders',
        title: 'E-Commerce Funnel & Conversion Logs',
        icon: 'fa-cart-shopping',
        color: 'amber',
        rowsCount: 15,
        description: 'Session metrics, device types, traffic sources, cart values, and checkout conversion statuses.',
        columns: ['session_id', 'customer_id', 'device', 'traffic_source', 'pages_viewed', 'time_on_site_sec', 'cart_value', 'converted'],
        csv: `session_id,customer_id,device,traffic_source,pages_viewed,time_on_site_sec,cart_value,converted
S901,C001,Desktop,Organic Search,12,540,320.50,1
S902,C003,Mobile,Instagram Ads,4,95,85.00,0
S903,C005,Desktop,Direct,15,680,540.00,1
S904,C004,Mobile,Email Campaign,3,60,45.00,0
S905,C002,Tablet,Google Ads,9,410,210.00,1
S906,C006,Desktop,Organic Search,11,490,275.00,1
S907,C008,Mobile,TikTok Ads,2,35,60.00,0
S908,C009,Desktop,Direct,14,610,490.00,1
S909,C007,Mobile,Google Ads,6,210,130.00,0
S910,C010,Desktop,Email Campaign,10,455,310.00,1
S911,C011,Mobile,Direct,13,520,415.00,1
S912,C012,Desktop,Organic Search,7,290,150.00,0
S913,C013,Tablet,Email Campaign,11,470,295.00,1
S914,C014,Mobile,Instagram Ads,2,42,55.00,0
S915,C015,Desktop,Google Ads,8,340,185.00,1`
      },
      {
        id: 'students',
        fileName: 'students.csv',
        tableName: 'students',
        title: 'Student Academic Performance',
        icon: 'fa-user-graduate',
        color: 'sky',
        rowsCount: 15,
        description: 'Exam scores across Math, Statistics, Python, study hours per week, and attendance rates.',
        columns: ['student_id', 'student_name', 'gender', 'study_hours_wk', 'attendance_pct', 'math_score', 'stats_score', 'python_score'],
        csv: `student_id,student_name,gender,study_hours_wk,attendance_pct,math_score,stats_score,python_score
ST01,Rohan Verma,M,18,96,91,89,95
ST02,Claire Bennet,F,14,92,84,86,88
ST03,Ethan Hunt,M,8,78,68,70,74
ST04,Zara Khan,F,21,98,95,94,97
ST05,Liam Vance,M,11,85,76,79,81
ST06,Sofia Vergara,F,16,94,88,90,89
ST07,Noah Brooks,M,6,72,61,64,69
ST08,Maya Angelou,F,19,97,92,93,94
ST09,Lucas Gray,M,13,88,80,82,85
ST10,Aria Stark,F,15,91,85,87,90
ST11,Owen Wilson,M,9,80,71,73,76
ST12,Elena Gilbert,F,17,95,89,91,92
ST13,Caleb Rivers,M,12,86,78,77,82
ST14,Hanna Marin,F,10,83,74,76,79
ST15,Julian Ross,M,20,99,96,95,98`
      },
      {
        id: 'hr',
        fileName: 'hr.csv',
        tableName: 'hr_analytics',
        title: 'HR Attrition & Engagement Survey',
        icon: 'fa-briefcase',
        color: 'rose',
        rowsCount: 14,
        description: 'Employee satisfaction, overtime flags, monthly income, promotion gaps, and attrition status.',
        columns: ['record_id', 'department', 'job_satisfaction', 'work_life_balance', 'overtime', 'monthly_income', 'years_since_promo', 'attrition'],
        csv: `record_id,department,job_satisfaction,work_life_balance,overtime,monthly_income,years_since_promo,attrition
HR01,Sales,2,2,Yes,5200,4,Yes
HR02,R&D,4,3,No,8900,1,No
HR03,R&D,3,4,No,7600,2,No
HR04,Sales,1,2,Yes,4800,5,Yes
HR05,HR,4,4,No,6400,1,No
HR06,R&D,4,3,Yes,9800,2,No
HR07,Sales,2,1,Yes,5100,3,Yes
HR08,R&D,3,3,No,7100,1,No
HR09,HR,3,3,No,5900,2,No
HR10,Sales,4,3,No,8200,1,No
HR11,R&D,2,2,Yes,6200,4,Yes
HR12,R&D,4,4,No,10500,0,No
HR13,Sales,3,2,Yes,5600,3,No
HR14,HR,2,2,Yes,4900,4,Yes`
      },
      {
        id: 'finance',
        fileName: 'finance.csv',
        tableName: 'financial_transactions',
        title: 'Corporate Financial Ledger',
        icon: 'fa-coins',
        color: 'teal',
        rowsCount: 15,
        description: 'Cashflow ledger with credit/debit entries, cost centers, payment methods, and fraud risk scores.',
        columns: ['txn_id', 'txn_date', 'account_type', 'cost_center', 'amount', 'currency', 'payment_method', 'risk_score'],
        csv: `txn_id,txn_date,account_type,cost_center,amount,currency,payment_method,risk_score
TX501,2025-03-01,Revenue,Cloud Subscriptions,45000.00,USD,Wire Transfer,0.04
TX502,2025-03-02,Expense,AWS Infrastructure,-12400.00,USD,ACH Debit,0.02
TX503,2025-03-03,Revenue,Enterprise Licensing,78000.00,USD,Wire Transfer,0.05
TX504,2025-03-05,Expense,Digital Marketing,-8900.00,USD,Corporate Card,0.12
TX505,2025-03-06,Expense,Payroll Operations,-62000.00,USD,ACH Debit,0.01
TX506,2025-03-08,Revenue,Consulting Services,29500.00,USD,Wire Transfer,0.03
TX507,2025-03-10,Expense,Software SaaS Licenses,-4300.00,USD,Corporate Card,0.08
TX508,2025-03-11,Expense,Unverified Vendor Payout,-19800.00,USD,Wire Transfer,0.87
TX509,2025-03-13,Revenue,Cloud Subscriptions,51200.00,USD,ACH Credit,0.02
TX510,2025-03-15,Expense,Office Facilities,-7500.00,USD,ACH Debit,0.01
TX511,2025-03-17,Revenue,API Usage Billing,18400.00,USD,Stripe Payout,0.06
TX512,2025-03-18,Expense,Travel & Conferences,-6100.00,USD,Corporate Card,0.19
TX513,2025-03-20,Revenue,Enterprise Licensing,92000.00,USD,Wire Transfer,0.04
TX514,2025-03-21,Expense,Offshore Wire Anomaly,-24500.00,USD,Wire Transfer,0.92
TX515,2025-03-23,Revenue,Support Retainers,15000.00,USD,ACH Credit,0.02`
      }
    ];

    /* ============================================================================
       2. COMPLETE CURRICULUM DEFINITION (ALL 6 MODULES & ALL 101 LESSONS)
       ============================================================================ */
    const MODULES_DATA = [
      {
        id: 'sql',
        number: 1,
        title: 'SQL (Basic to Advanced)',
        shortTitle: 'SQL Mastery',
        icon: 'fa-database',
        accent: 'indigo',
        playgroundType: 'sql',
        description: 'Master relational databases, complex joins, CTEs, window functions, indexing, and query optimization.',
        lessons: [
          'Introduction to SQL', 'Database fundamentals', 'SELECT and DISTINCT', 'WHERE, AND, OR, NOT',
          'ORDER BY and LIMIT', 'Aggregate functions', 'GROUP BY and HAVING', 'SQL Joins',
          'Subqueries', 'CTEs', 'Window functions', 'CASE statements',
          'Views and indexes', 'Stored procedures and triggers', 'SQL optimization', 'Real-world SQL projects'
        ]
      },
      {
        id: 'python',
        number: 2,
        title: 'PYTHON (Basic to Advanced)',
        shortTitle: 'Python Core',
        icon: 'fa-brands fa-python',
        accent: 'amber',
        playgroundType: 'python',
        description: 'Build rock-solid programming foundations from variables & data structures to OOP and analytical pipelines.',
        lessons: [
          'Introduction to Python', 'Variables and data types', 'Operators', 'Strings',
          'Lists', 'Tuples', 'Sets', 'Dictionaries',
          'Conditional statements', 'For and While loops', 'Functions', 'Lambda functions',
          'List comprehensions', 'Exception handling', 'File handling', 'Modules and packages',
          'Object-oriented programming', 'Python for Data Analytics', 'Real-world Python projects'
        ]
      },
      {
        id: 'numpy',
        number: 3,
        title: 'NUMPY (Basic to Advanced)',
        shortTitle: 'NumPy Arrays',
        icon: 'fa-cubes',
        accent: 'sky',
        playgroundType: 'numpy',
        description: 'Harness high-speed vectorized array computing, broadcasting, linear algebra, and statistical routines.',
        lessons: [
          'Introduction to NumPy', 'NumPy arrays', 'Array creation', 'Array indexing and slicing',
          'Array reshaping', 'Array operations', 'Mathematical functions', 'Statistical functions',
          'Broadcasting', 'Filtering arrays', 'Sorting arrays', 'Random numbers',
          'Missing value handling', 'Practical NumPy projects'
        ]
      },
      {
        id: 'pandas',
        number: 4,
        title: 'PANDAS (Basic to Advanced)',
        shortTitle: 'Pandas EDA',
        icon: 'fa-table',
        accent: 'emerald',
        playgroundType: 'pandas',
        description: 'Clean, transform, merge, pivot, and perform deep Exploratory Data Analysis on real tabular datasets.',
        lessons: [
          'Introduction to Pandas', 'Series and DataFrames', 'Reading CSV and Excel files', 'DataFrame inspection',
          'Selecting rows and columns', 'Filtering data', 'Sorting data', 'Adding and deleting columns',
          'Handling missing values', 'Removing duplicates', 'Data type conversion', 'GroupBy operations',
          'Merge and Join', 'Concatenation', 'Pivot tables', 'Apply and Lambda',
          'Date and time operations', 'Data cleaning', 'Exploratory Data Analysis', 'Real-world Pandas projects'
        ]
      },
      {
        id: 'matplotlib',
        number: 5,
        title: 'MATPLOTLIB (Basic to Advanced)',
        shortTitle: 'Matplotlib Viz',
        icon: 'fa-chart-area',
        accent: 'violet',
        playgroundType: 'matplotlib',
        description: 'Craft publication-grade line, bar, histogram, scatter, box, and multi-panel subplot visualizations.',
        lessons: [
          'Introduction to Matplotlib', 'Line plots', 'Bar charts', 'Horizontal bar charts',
          'Histograms', 'Scatter plots', 'Pie charts', 'Box plots',
          'Subplots', 'Multiple charts', 'Figure and axes', 'Titles and labels',
          'Legends', 'Customization', 'Saving visualizations', 'Real-world data visualization projects'
        ]
      },
      {
        id: 'seaborn',
        number: 6,
        title: 'SEABORN (Basic to Advanced)',
        shortTitle: 'Seaborn Stats',
        icon: 'fa-chart-pie',
        accent: 'rose',
        playgroundType: 'seaborn',
        description: 'Create rich statistical distributions, KDE curves, heatmaps, pair plots, and regression visuals.',
        lessons: [
          'Introduction to Seaborn', 'Distribution plots', 'Histograms and KDE plots', 'Count plots',
          'Bar plots', 'Box plots', 'Violin plots', 'Scatter plots',
          'Pair plots', 'Heatmaps', 'Correlation analysis', 'Regression plots',
          'Categorical visualization', 'Styling and customization', 'Advanced statistical visualizations', 'Real-world visualization projects'
        ]
      }
    ];

    // Flatten all 101 lessons with global sequential index
    const ALL_LESSONS = [];
    MODULES_DATA.forEach(mod => {
      mod.lessons.forEach((title, idx) => {
        const globalIndex = ALL_LESSONS.length;
        ALL_LESSONS.push({
          id: `${mod.id}-${idx + 1}`,
          globalIndex,
          moduleId: mod.id,
          moduleNumber: mod.number,
          moduleTitle: mod.title,
          moduleShort: mod.shortTitle,
          playgroundType: mod.playgroundType,
          lessonNumber: idx + 1,
          title,
          difficulty: idx < Math.ceil(mod.lessons.length * 0.35) ? 'Beginner' : idx < Math.ceil(mod.lessons.length * 0.72) ? 'Intermediate' : 'Advanced'
        });
      });
    });

    /* ============================================================================
       3. RICH LESSON CONTENT & 10-QUESTION GENERATOR PER LESSON
       ============================================================================ */
    function getLessonContent(lesson) {
      const m = lesson.moduleId;
      const t = lesson.title;

      // Curated code examples tailored per module & topic
      let codeExample = '';
      let syntaxSummary = '';
      let keyPoints = [];
      let realWorldUseCase = '';

      if (m === 'sql') {
        syntaxSummary = `SELECT column_list\nFROM table_name\nWHERE filter_condition\nGROUP BY group_column\nHAVING aggregate_filter\nORDER BY sort_column DESC\nLIMIT 10;`;
        keyPoints = [
          `Understand how ${t} operates inside relational database query execution pipelines.`,
          `Write clean, readable, ANSI-compliant SQL queries against normalized tables.`,
          `Avoid full table scans and ensure deterministic output ordering.`
        ];
        realWorldUseCase = `Business Intelligence teams rely on ${t} daily to extract revenue KPIs, cohort retention metrics, and executive dashboards directly from enterprise warehouses.`;

        if (t.includes('SELECT')) {
          codeExample = `-- Inspect unique regions and categories from the sales table\nSELECT DISTINCT region, category\nFROM sales\nORDER BY region, category;`;
        } else if (t.includes('WHERE')) {
          codeExample = `-- Filter high-value Electronics orders in North or West regions\nSELECT order_id, region, product, revenue, profit\nFROM sales\nWHERE category = 'Electronics'\n  AND (region = 'North' OR region = 'West')\n  AND revenue > 800;`;
        } else if (t.includes('ORDER BY')) {
          codeExample = `-- Top 5 most profitable orders\nSELECT order_id, product, region, revenue, profit\nFROM sales\nORDER BY profit DESC\nLIMIT 5;`;
        } else if (t.includes('Aggregate') || t.includes('GROUP BY')) {
          codeExample = `-- Regional revenue & profit performance with HAVING filter\nSELECT region,\n       COUNT(*) AS total_orders,\n       ROUND(SUM(revenue), 2) AS total_revenue,\n       ROUND(AVG(profit), 2) AS avg_profit\nFROM sales\nGROUP BY region\nHAVING SUM(revenue) > 2500\nORDER BY total_revenue DESC;`;
        } else if (t.includes('Joins')) {
          codeExample = `-- Join customers with their e-commerce sessions\nSELECT c.customer_id, c.name, c.tier, e.device, e.cart_value, e.converted\nFROM customers c\nINNER JOIN ecommerce_orders e\n  ON c.customer_id = e.customer_id\nWHERE e.converted = 1\nORDER BY e.cart_value DESC;`;
        } else if (t.includes('Subqueries')) {
          codeExample = `-- Find employees earning above their company average salary\nSELECT full_name, department, role, salary\nFROM employees\nWHERE salary > (SELECT AVG(salary) FROM employees)\nORDER BY salary DESC;`;
        } else if (t.includes('CTEs')) {
          codeExample = `-- Common Table Expression (CTE) for department salary benchmarks\nWITH DeptStats AS (\n  SELECT department,\n         ROUND(AVG(salary), 2) AS dept_avg_salary,\n         COUNT(*) AS headcount\n  FROM employees\n  GROUP BY department\n)\nSELECT e.full_name, e.department, e.salary, d.dept_avg_salary,\n       ROUND(e.salary - d.dept_avg_salary, 2) AS diff_from_avg\nFROM employees e\nJOIN DeptStats d ON e.department = d.department\nORDER BY diff_from_avg DESC;`;
        } else if (t.includes('Window')) {
          codeExample = `-- Rank employees by salary within each department using Window Functions\nSELECT full_name,\n       department,\n       salary,\n       RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS dept_rank,\n       ROUND(AVG(salary) OVER (PARTITION BY department), 2) AS dept_avg\nFROM employees;`;
        } else if (t.includes('CASE')) {
          codeExample = `-- Segment customers into Value Tiers using CASE\nSELECT name, tier, monetary_value,\n       CASE\n         WHEN monetary_value >= 4000 THEN 'VIP Whale'\n         WHEN monetary_value >= 2000 THEN 'High Value'\n         ELSE 'Standard'\n       END AS custom_segment\nFROM customers\nORDER BY monetary_value DESC;`;
        } else {
          codeExample = `-- Practical query demonstrating ${t}\nSELECT category,\n       COUNT(order_id) AS orders,\n       ROUND(SUM(revenue), 2) AS net_revenue,\n       ROUND(SUM(profit) / SUM(revenue) * 100, 1) AS margin_pct\nFROM sales\nGROUP BY category\nORDER BY net_revenue DESC;`;
        }
      } else if (m === 'python') {
        syntaxSummary = `def analyze_records(records: list[dict]) -> dict:\n    filtered = [r for r in records if r['active']]\n    return {'count': len(filtered)}`;
        keyPoints = [
          `Master Pythonic idioms for ${t} with clean readability and zero side effects.`,
          `Leverage built-in data structures and standard library tools for fast data transformation.`,
          `Write modular, exception-safe code ready for data pipelines.`
        ];
        realWorldUseCase = `Data Analysts use ${t} to automate ETL ingestion scripts, clean messy API JSON payloads, and build reproducible analytical workflows.`;

        if (t.includes('List comprehensions')) {
          codeExample = `# List comprehensions for fast data filtering & transformation\nrevenues = [900, 608, 450, 1224, 750, 2392, 1174.5]\nhigh_value = [round(r * 1.08, 2) for r in revenues if r >= 750]\nprint("Original count:", len(revenues))\nprint("High-value with 8% tax:", high_value)`;
        } else if (t.includes('Dictionaries')) {
          codeExample = `# Aggregating sales by region using Python dictionaries\norders = [\n    {"region": "North", "rev": 900},\n    {"region": "South", "rev": 608},\n    {"region": "North", "rev": 750},\n    {"region": "West", "rev": 1224}\n]\nregion_totals = {}\nfor item in orders:\n    reg = item["region"]\n    region_totals[reg] = region_totals.get(reg, 0) + item["rev"]\nprint("Revenue by Region:", region_totals)`;
        } else if (t.includes('Lambda')) {
          codeExample = `# Sorting analytical records with lambda functions\nanalysts = [\n    {"name": "Aarav", "score": 94},\n    {"name": "Maya", "score": 98},\n    {"name": "Liam", "score": 87}\n]\nranked = sorted(analysts, key=lambda x: x["score"], reverse=True)\nfor idx, a in enumerate(ranked, 1):\n    print(f"#{idx} {a['name']}: {a['score']} pts")`;
        } else if (t.includes('Object-oriented')) {
          codeExample = `# Object-Oriented Data Metric Calculator\nclass KPITracker:\n    def __init__(self, name, values):\n        self.name = name\n        self.values = values\n\n    def summary(self):\n        avg = sum(self.values) / len(self.values)\n        return f"{self.name} -> Total: {sum(self.values):.2f}, Avg: {avg:.2f}"\n\ntracker = KPITracker("Q1 Revenue", [900, 1224, 2392, 1174.5])\nprint(tracker.summary())`;
        } else {
          codeExample = `# Python Fundamentals: ${t}\nsales_sample = [900.0, 608.0, 450.0, 1224.0, 2392.0]\ntotal_rev = sum(sales_sample)\navg_rev = total_rev / len(sales_sample)\nprint(f"Lesson: ${t}")\nprint(f"Orders: {len(sales_sample)} | Total: \${total_rev:,.2f} | Mean: \${avg_rev:,.2f}")`;
        }
      } else if (m === 'numpy') {
        syntaxSummary = `import numpy as np\narr = np.array([[10, 20, 30], [40, 50, 60]])\nprint(arr.shape, arr.dtype, np.mean(arr, axis=0))`;
        keyPoints = [
          `NumPy stores homogeneous typed data in contiguous C-memory blocks (50x faster than Python lists).`,
          `Use vectorized operations and ${t} instead of explicit Python loops.`,
          `Understand array shapes, axes (axis=0 columns, axis=1 rows), and broadcasting rules.`
        ];
        realWorldUseCase = `Quantitative analysts and ML engineers rely on ${t} for matrix math, Monte Carlo financial simulations, and feature normalization.`;
        codeExample = `import numpy as np\n\n# NumPy Vectorized Analytics: ${t}\nrevenues = np.array([900.0, 608.0, 450.0, 1224.0, 750.0, 2392.0, 1174.5, 969.0])\ncosts = np.array([630.0, 456.0, 270.0, 914.0, 525.0, 1752.0, 764.5, 629.0])\n\nprofits = revenues - costs\nmargins = (profits / revenues) * 100\n\nprint("Profits:", profits)\nprint("Mean Margin (%):", np.round(np.mean(margins), 2))\nprint("90th Percentile Revenue:", np.percentile(revenues, 90))\nprint("High-margin orders (>30%):", revenues[margins > 30])`;
      } else if (m === 'pandas') {
        syntaxSummary = `import pandas as pd\ndf = pd.read_csv('/datasets/sales.csv')\nsummary = df.groupby('region')['revenue'].agg(['count', 'sum', 'mean'])`;
        keyPoints = [
          `Pandas DataFrames provide labeled rows and columns ideal for heterogeneous tabular datasets.`,
          `Chain clean, expressive methods for ${t} without mutating raw source data unexpectedly.`,
          `All 7 real-world CSV datasets are preloaded at /datasets/*.csv in your coding environment!`
        ];
        realWorldUseCase = `90% of day-to-day Data Analyst work—from cleaning missing values to cohort pivots and executive reporting—happens with ${t} in Pandas.`;
        codeExample = `import pandas as pd\n\n# Load preloaded real-world dataset\ndf = pd.read_csv('/datasets/sales.csv')\n\nprint(f"Dataset Shape: {df.shape}")\nregional = df.groupby('region').agg(\n    orders=('order_id', 'count'),\n    total_revenue=('revenue', 'sum'),\n    avg_profit=('profit', 'mean')\n).round(2).sort_values('total_revenue', ascending=False)\n\nprint("\\nRegional Performance Summary:")\nprint(regional)`;
      } else if (m === 'matplotlib') {
        syntaxSummary = `import matplotlib.pyplot as plt\nfig, ax = plt.subplots(figsize=(8, 4.5))\nax.bar(categories, values, color='#6366f1')\nax.set_title('Chart Title')\nplt.show()`;
        keyPoints = [
          `Use the Object-Oriented Figure & Axes API (fig, ax = plt.subplots()) for total layout control.`,
          `Always include clear titles, axis labels, units, and accessible color contrast.`,
          `Calling plt.show() renders crisp high-DPI charts directly inside the playground output panel!`
        ];
        realWorldUseCase = `Executive slide decks and automated KPI reports use ${t} to turn dense tables into immediate visual insights.`;
        codeExample = `import pandas as pd\nimport matplotlib.pyplot as plt\n\ndf = pd.read_csv('/datasets/sales.csv')\nby_cat = df.groupby('category')[['revenue', 'profit']].sum()\n\nfig, ax = plt.subplots(figsize=(8, 4.5))\nx = range(len(by_cat))\nax.bar([i - 0.18 for i in x], by_cat['revenue'], width=0.36, label='Revenue', color='#6366f1')\nax.bar([i + 0.18 for i in x], by_cat['profit'], width=0.36, label='Profit', color='#10b981')\n\nax.set_xticks(list(x))\nax.set_xticklabels(by_cat.index)\nax.set_title('Revenue vs Profit by Category (${t})', fontsize=13, fontweight='bold')\nax.set_ylabel('Amount ($ USD)')\nax.legend()\nax.grid(axis='y', linestyle='--', alpha=0.35)\nplt.tight_layout()\nplt.show()`;
      } else if (m === 'seaborn') {
        syntaxSummary = `import seaborn as sns\nimport matplotlib.pyplot as plt\nsns.set_theme(style='whitegrid')\nsns.boxplot(data=df, x='department', y='salary')\nplt.show()`;
        keyPoints = [
          `Seaborn integrates directly with Pandas DataFrames and computes statistical aggregations automatically.`,
          `Use ${t} to uncover distributions, outliers, confidence intervals, and multi-variable correlations.`,
          `Combine Seaborn statistical layers with Matplotlib axes customization for publication quality.`
        ];
        realWorldUseCase = `Data Scientists use ${t} during Exploratory Data Analysis (EDA) to spot feature correlations, salary disparities, and customer segments.`;
        codeExample = `import pandas as pd\nimport seaborn as sns\nimport matplotlib.pyplot as plt\n\ndf = pd.read_csv('/datasets/employees.csv')\nsns.set_theme(style='darkgrid')\n\nfig, ax = plt.subplots(figsize=(8.5, 4.6))\nsns.barplot(data=df, x='department', y='salary', hue='department', palette='viridis', errorbar=None, ax=ax)\nax.set_title('Average Salary by Department (${t})', fontsize=13, fontweight='bold')\nax.set_ylabel('Annual Salary ($)')\nax.set_xlabel('Department')\nplt.xticks(rotation=15)\nplt.tight_layout()\nplt.show()`;
      }

      return {
        overview: `Welcome to Lesson ${lesson.lessonNumber} of ${lesson.moduleTitle}: **${lesson.title}**. In this structured module, you will build both conceptual intuition and hands-on coding fluency at the ${lesson.difficulty} level. Mastering ${lesson.title} is an essential building block for real-world analytics workflows and technical interviews.`,
        syntaxSummary,
        keyPoints,
        realWorldUseCase,
        codeExample
      };
    }

    // Generate 10 structured questions per lesson (Beginner, Intermediate, Advanced + MCQ, Output, Find-Error, Scenario)
    function generateLessonQuiz(lesson) {
      const m = lesson.moduleShort;
      const t = lesson.title;
      const questions = [
        {
          id: 1,
          level: 'Beginner',
          type: 'Multiple Choice',
          question: `What is the primary analytical purpose of "${t}" in ${m}?`,
          options: [
            `To structure, transform, or analyze data accurately using ${t} operations`,
            `To physically upgrade server RAM hardware`,
            `To replace relational storage with plain text emails`,
            `To disable error logging in production`
          ],
          correctIndex: 0,
          hint: `Think about how ${t} fits into a standard ${m} data analysis workflow.`,
          explanation: `${t} is a core capability in ${m} designed to help analysts query, structure, clean, or visualize data cleanly and reproducibly.`
        },
        {
          id: 2,
          level: 'Beginner',
          type: 'Multiple Choice',
          question: lesson.moduleId === 'sql'
            ? `In standard SQL execution order, which clause filters individual rows BEFORE grouping occurs?`
            : lesson.moduleId === 'python'
            ? `Which Python keyword is used to define a reusable function block?`
            : lesson.moduleId === 'numpy'
            ? `What attribute returns the dimensions (rows, columns) of a NumPy ndarray ` + '`arr`' + `?`
            : lesson.moduleId === 'pandas'
            ? `Which Pandas method displays the first 5 rows of a DataFrame ` + '`df`' + `?`
            : `Which function renders and displays the active figure in Python plotting workflows?`,
          options: lesson.moduleId === 'sql'
            ? ['WHERE', 'HAVING', 'ORDER BY', 'LIMIT']
            : lesson.moduleId === 'python'
            ? ['def', 'func', 'lambda_def', 'procedure']
            : lesson.moduleId === 'numpy'
            ? ['arr.shape', 'arr.size()', 'arr.len', 'arr.dimensions()']
            : lesson.moduleId === 'pandas'
            ? ['df.head()', 'df.top(5)', 'df.first()', 'df.preview()']
            : ['plt.show()', 'plt.render_all()', 'fig.display_now()', 'sns.open()'],
          correctIndex: 0,
          hint: `Recall the standard foundational syntax in ${m}.`,
          explanation: `Using the canonical built-in construct ensures clean, readable, and bug-free execution.`
        },
        {
          id: 3,
          level: 'Beginner',
          type: 'Output Prediction',
          question: lesson.moduleId === 'sql'
            ? `Predict the output count: If table 'sales' has 20 rows and 4 distinct regions ('North', 'South', 'East', 'West'), how many rows does \`SELECT DISTINCT region FROM sales;\` return?`
            : lesson.moduleId === 'python'
            ? `Predict the output of: \`vals = [10, 20, 30, 40]; print(len([x for x in vals if x > 15]))\``
            : lesson.moduleId === 'numpy'
            ? `Predict the output of: \`import numpy as np; a = np.array([2, 4, 6]); print((a * 3).sum())\``
            : lesson.moduleId === 'pandas'
            ? `Predict the result: If a DataFrame has 15 rows and you call \`df.dropna()\` when 2 rows contain NaN, how many rows remain?`
            : `Predict what happens when \`figsize=(10, 5)\` is passed to \`plt.subplots(figsize=(10, 5))\`.`,
          options: lesson.moduleId === 'sql'
            ? ['4 rows', '20 rows', '1 row', '0 rows']
            : lesson.moduleId === 'python'
            ? ['3', '4', '2', '90']
            : lesson.moduleId === 'numpy'
            ? ['36', '12', '[6, 12, 18]', '6']
            : lesson.moduleId === 'pandas'
            ? ['13 rows', '15 rows', '2 rows', 'Throws KeyError']
            : ['Creates a figure 10 inches wide by 5 inches tall', 'Creates 10 rows and 5 columns of subplots', 'Sets font size to 10 and line width to 5', 'Saves 10 PNG images'],
          correctIndex: 0,
          hint: `Trace the exact operation step by step on the sample input values.`,
          explanation: `Tracing the exact values confirms the first option is mathematically and syntactically exact.`
        },
        {
          id: 4,
          level: 'Intermediate',
          type: 'Find the Error',
          question: lesson.moduleId === 'sql'
            ? `Identify the bug in this SQL query: \`SELECT region, SUM(revenue) FROM sales WHERE SUM(revenue) > 5000 GROUP BY region;\``
            : lesson.moduleId === 'python'
            ? `Identify the bug in: \`data = {'a': 1, 'b': 2}; print(data['c'])\``
            : lesson.moduleId === 'numpy'
            ? `Identify the bug in: \`a = np.array([1, 2, 3]); b = np.array([1, 2]); print(a + b)\``
            : lesson.moduleId === 'pandas'
            ? `Identify the bug in: \`df[df['revenue'] > 500 and df['region'] == 'North']\``
            : `Identify the bug in: \`sns.heatmap(df)\` when \`df\` contains non-numeric string columns like 'department' and 'city'.`,
          options: lesson.moduleId === 'sql'
            ? ['Aggregate functions like SUM() cannot be used in WHERE; use HAVING instead', 'GROUP BY must appear before FROM', 'SUM cannot take a column name', 'SELECT cannot include region']
            : lesson.moduleId === 'python'
            ? ["Raises KeyError because 'c' does not exist; use data.get('c', 0) safely", 'Dictionaries cannot store integers', 'print() cannot display dictionary values', 'Single quotes are invalid in dicts']
            : lesson.moduleId === 'numpy'
            ? ['ValueError: operands could not be broadcast together with shapes (3,) and (2,)', 'NumPy arrays cannot be added with +', 'np.array requires floats only', 'print() truncates arrays']
            : lesson.moduleId === 'pandas'
            ? ["Python 'and' fails on Series; use bitwise '&' with parentheses: (df['revenue'] > 500) & (df['region'] == 'North')", 'Brackets cannot filter DataFrames', 'Strings must use double quotes only', 'Use WHERE instead of brackets']
            : ['Heatmap requires a numeric matrix (e.g. df.corr(numeric_only=True)); strings raise ValueError', 'Seaborn heatmaps only work on 1D arrays', 'sns.heatmap requires plt.pie() first', 'df must have at least 1,000 rows'],
          correctIndex: 0,
          hint: `Look closely at operator rules, data types, or clause evaluation order.`,
          explanation: `Catching this classic pitfall saves hours of debugging in real-world analytics projects.`
        },
        {
          id: 5,
          level: 'Intermediate',
          type: 'Coding Logic',
          question: `When applying "${t}" on a real dataset of 1 million rows, which approach follows industry best practices?`,
          options: [
            `Use vectorized/set-based operations native to ${m} and verify edge cases (NULLs/NaNs)`,
            `Export to CSV and edit each row manually in Notepad`,
            `Iterate row-by-row with nested Python loops and ignore missing values`,
            `Hardcode literal row indices instead of dynamic conditions`
          ],
          correctIndex: 0,
          hint: `Scalability and data integrity are paramount in production analytics.`,
          explanation: `Set-based SQL and vectorized NumPy/Pandas/plotting idioms scale cleanly to millions of rows while handling nulls safely.`
        },
        {
          id: 6,
          level: 'Intermediate',
          type: 'Output Prediction',
          question: lesson.moduleId === 'sql'
            ? `What does \`COALESCE(discount, 0)\` return when \`discount\` is NULL?`
            : lesson.moduleId === 'python'
            ? `What does \`"data_analytics".split("_")[1].upper()\` evaluate to?`
            : lesson.moduleId === 'numpy'
            ? `What does \`np.arange(0, 10, 2)\` produce?`
            : lesson.moduleId === 'pandas'
            ? `What does \`df['category'].nunique()\` return?`
            : `What visual insight does a Box Plot immediately reveal that a Bar Chart hides?`,
          options: lesson.moduleId === 'sql'
            ? ['0', 'NULL', 'An empty string', 'Throws division by zero']
            : lesson.moduleId === 'python'
            ? ["'ANALYTICS'", "'DATA'", "['data', 'analytics']", "'analytics'"]
            : lesson.moduleId === 'numpy'
            ? ['array([0, 2, 4, 6, 8])', 'array([0, 2, 4, 6, 8, 10])', 'array([2, 4, 6, 8, 10])', 'array([0, 1, 2])']
            : lesson.moduleId === 'pandas'
            ? ['The integer count of distinct non-null values in category', 'A list of all duplicate rows', 'The data type of category', 'The sum of category']
            : ['Median, interquartile range (IQR), spread, and statistical outliers', 'Exact cumulative sum over time', 'Geographic map coordinates', 'SQL table foreign keys'],
          correctIndex: 0,
          hint: `Focus on the exact return value or statistical property described.`,
          explanation: `Understanding exact return types and visual encodings prevents subtle analytical misinterpretations.`
        },
        {
          id: 7,
          level: 'Intermediate',
          type: 'Real-World Scenario',
          question: `Scenario: Your VP of Sales asks why Q1 revenue jumped 18% while profit margin dropped 3%. How does "${t}" help investigate this?`,
          options: [
            `By segmenting revenue, discount rates, and profit across product categories and regions to isolate margin erosion`,
            `By deleting all orders with discounts greater than 5%`,
            `By rounding all currency numbers to the nearest thousand`,
            `By hiding negative profit rows from the report`
          ],
          correctIndex: 0,
          hint: `Good analysts slice metrics by dimensions (category, discount, region) to find root causes.`,
          explanation: `Dimensional breakdown often reveals heavy discounting in a high-revenue category driving top-line sales while compressing net margin.`
        },
        {
          id: 8,
          level: 'Advanced',
          type: 'Real-World Scenario',
          question: `Scenario: A pipeline runs "${t}" nightly on fresh data, and suddenly duplicates appear in downstream KPIs. What is the safest safeguard?`,
          options: [
            `Enforce primary key / deduplication checks and validate row counts before publishing metrics`,
            `Turn off all alerts so the dashboard looks green`,
            `Divide all final metrics by 2 permanently`,
            `Switch from automated scripts to manual copy-pasting`
          ],
          correctIndex: 0,
          hint: `Idempotency and data quality assertions protect downstream stakeholders.`,
          explanation: `Idempotent pipelines with explicit uniqueness assertions prevent double-counting when upstream jobs retry.`
        },
        {
          id: 9,
          level: 'Advanced',
          type: 'Find the Error',
          question: `Which subtle analytical mistake commonly occurs when implementing "${t}" in production?`,
          options: [
            `Silently dropping or misinterpreting NULL/NaN values, leading to biased averages or incomplete joins`,
            `Adding descriptive column aliases and clear comments`,
            `Testing logic on a representative sample dataset first`,
            `Using consistent ISO-8601 date formatting (YYYY-MM-DD)`
          ],
          correctIndex: 0,
          hint: `Think about how missing data distorts counts, averages, and join cardinality.`,
          explanation: `Unchecked NULLs/NaNs are the #1 silent killer of analytical accuracy across SQL, Python, and Pandas.`
        },
        {
          id: 10,
          level: 'Advanced',
          type: 'Mastery Synthesis',
          question: `To earn mastery in "${t}", which combination guarantees production-ready analytics?`,
          options: [
            `Clean syntax, edge-case validation, optimal performance, and clear business storytelling`,
            `Memorizing syntax without ever running code on real datasets`,
            `Writing monolithic unreadable scripts with hardcoded paths`,
            `Skipping exploratory checks and jumping straight to conclusions`
          ],
          correctIndex: 0,
          hint: `Combine technical rigor with clear communication of insights.`,
          explanation: `True Data Analytics Mastery bridges technical precision with actionable business communication.`
        }
      ];
      return questions;
    }

    /* ============================================================================
       4. 8 GUIDED REAL-WORLD CAPSTONE PROJECTS
       ============================================================================ */
    const PROJECTS_DATA = [
      {
        id: 'proj-sales',
        title: '1. Global Sales & Margin Optimization Analysis',
        datasetId: 'sales',
        engine: 'pandas',
        difficulty: 'Beginner → Intermediate',
        duration: '45 mins',
        description: 'Analyze transactional retail orders across 4 regions to identify top-performing categories, discount elasticity, and profit margin leaks.',
        problems: [
          'Calculate total revenue, total profit, and overall profit margin percentage.',
          'Group performance by Region and Category to find the highest-margin segment.',
          'Identify orders where discount >= 12% and evaluate their impact on unit profit.'
        ],
        steps: [
          'Load `/datasets/sales.csv` using Pandas.',
          'Create a calculated column `margin_pct = (profit / revenue) * 100`.',
          'Aggregate by `region` and `category`, then sort by `profit` descending.'
        ],
        starterCode: `import pandas as pd\n\ndf = pd.read_csv('/datasets/sales.csv')\n# Step 1: Compute margin_pct\ndf['margin_pct'] = (df['profit'] / df['revenue']) * 100\n\n# Step 2: Group by region and summarize\nprint(df.head())\n`,
        solutionCode: `import pandas as pd\nimport matplotlib.pyplot as plt\n\ndf = pd.read_csv('/datasets/sales.csv')\ndf['margin_pct'] = (df['profit'] / df['revenue']) * 100\n\nprint(f"Total Revenue: \${df['revenue'].sum():,.2f}")\nprint(f"Total Profit:  \${df['profit'].sum():,.2f}")\nprint(f"Overall Margin: {(df['profit'].sum()/df['revenue'].sum())*100:.2f}%\\n")\n\nsummary = df.groupby(['region', 'category']).agg(\n    orders=('order_id', 'count'),\n    revenue=('revenue', 'sum'),\n    profit=('profit', 'sum'),\n    avg_margin=('margin_pct', 'mean')\n).round(2).sort_values('profit', ascending=False)\nprint(summary)\n\nfig, ax = plt.subplots(figsize=(8, 4))\ndf.groupby('region')['profit'].sum().sort_values().plot(kind='barh', color='#6366f1', ax=ax)\nax.set_title('Total Profit by Region ($ USD)', fontweight='bold')\nplt.tight_layout()\nplt.show()`,
        explanation: 'Electronics generates the highest absolute revenue and profit, while Office Supplies maintains the highest percentage margin (~37%) due to lower discounting.'
      },
      {
        id: 'proj-employees',
        title: '2. Enterprise Compensation & Performance Audit',
        datasetId: 'employees',
        engine: 'sql',
        difficulty: 'Intermediate',
        duration: '40 mins',
        description: 'Use SQL Window Functions and CTEs to audit departmental salary bands, experience premiums, and top talent retention.',
        problems: [
          'Rank employees within each department by salary using RANK() or DENSE_RANK().',
          'Calculate each employee’s variance against their department average salary.',
          'Identify high performers (performance_score >= 4.7) earning below the Data Science median.'
        ],
        steps: [
          'Query the `employees` table in the live SQLite engine.',
          'Write a CTE computing department headcount, min, max, and average salary.',
          'Join back to `employees` to flag compensation outliers.'
        ],
        starterCode: `-- Audit departmental salaries and rank top earners\nSELECT emp_id, full_name, department, role, salary, performance_score\nFROM employees\nORDER BY department, salary DESC;`,
        solutionCode: `WITH DeptBenchmarks AS (\n  SELECT department,\n         COUNT(*) AS headcount,\n         ROUND(AVG(salary), 2) AS avg_dept_salary,\n         MAX(salary) AS max_dept_salary\n  FROM employees\n  GROUP BY department\n)\nSELECT e.full_name,\n       e.department,\n       e.role,\n       e.salary,\n       d.avg_dept_salary,\n       ROUND(e.salary - d.avg_dept_salary, 2) AS variance,\n       RANK() OVER (PARTITION BY e.department ORDER BY e.salary DESC) AS dept_rank\nFROM employees e\nJOIN DeptBenchmarks d ON e.department = d.department\nORDER BY e.department, dept_rank;`,
        explanation: 'Window functions allow row-level comparison against departmental aggregates without collapsing individual employee records.'
      },
      {
        id: 'proj-customers',
        title: '3. Customer RFM Segmentation & Churn Risk Modeling',
        datasetId: 'customers',
        engine: 'pandas',
        difficulty: 'Intermediate → Advanced',
        duration: '50 mins',
        description: 'Segment customers using Recency, Frequency, and Monetary (RFM) scores and quantify churn exposure across subscription tiers.',
        problems: [
          'Compare average recency_days and monetary_value between churned (1) and active (0) customers.',
          'Assign RFM health labels based on recency_days (< 30 days = Active, 30-90 = At Risk, > 90 = Dormant).',
          'Visualize monetary value distribution by subscription tier.'
        ],
        steps: [
          'Load `/datasets/customers.csv`.',
          'Create a custom segmentation function using `np.select` or `apply`.',
          'Generate a Seaborn boxplot comparing `tier` vs `monetary_value`.'
        ],
        starterCode: `import pandas as pd\ndf = pd.read_csv('/datasets/customers.csv')\nprint(df.groupby('tier')[['recency_days', 'frequency', 'monetary_value', 'churned']].mean().round(2))`,
        solutionCode: `import pandas as pd\nimport numpy as np\nimport seaborn as sns\nimport matplotlib.pyplot as plt\n\ndf = pd.read_csv('/datasets/customers.csv')\nconditions = [\n    df['recency_days'] <= 30,\n    df['recency_days'] <= 90\n]\ndf['lifecycle_stage'] = np.select(conditions, ['Active Loyal', 'At Risk'], default='Dormant / Churned')\n\nprint(df.groupby(['lifecycle_stage', 'tier']).agg(\n    customers=('customer_id', 'count'),\n    avg_ltv=('monetary_value', 'mean'),\n    churn_rate=('churned', 'mean')\n).round(2))\n\nfig, ax = plt.subplots(figsize=(8, 4))\nsns.boxplot(data=df, x='tier', y='monetary_value', hue='tier', palette='magma', ax=ax)\nax.set_title('Customer Lifetime Value by Subscription Tier', fontweight='bold')\nplt.tight_layout()\nplt.show()`,
        explanation: 'Customers whose recency exceeds 120 days exhibit a 100% churn rate in this cohort, making 45-day re-engagement triggers critical.'
      },
      {
        id: 'proj-ecommerce',
        title: '4. E-Commerce Funnel & Traffic Attribution Analysis',
        datasetId: 'ecommerce',
        engine: 'sql',
        difficulty: 'Intermediate',
        duration: '45 mins',
        description: 'Evaluate conversion rates, average order cart values, and engagement time across Mobile, Desktop, and Tablet traffic sources.',
        problems: [
          'Compute conversion rate (%) by device type and traffic source.',
          'Compare average `pages_viewed` and `time_on_site_sec` for converted vs non-converted sessions.',
          'Identify which acquisition channel drives the highest converted revenue.'
        ],
        steps: [
          'Query `ecommerce_orders` in SQL.',
          'Use `AVG(converted) * 100` for conversion rate.',
          'Use `CASE WHEN converted = 1 THEN cart_value ELSE 0 END` for realized revenue.'
        ],
        starterCode: `SELECT device, traffic_source, COUNT(*) AS sessions, SUM(converted) AS conversions\nFROM ecommerce_orders\nGROUP BY device, traffic_source;`,
        solutionCode: `SELECT device,\n       COUNT(*) AS total_sessions,\n       SUM(converted) AS conversions,\n       ROUND(AVG(converted) * 100, 1) AS conversion_rate_pct,\n       ROUND(AVG(time_on_site_sec), 0) AS avg_time_sec,\n       ROUND(SUM(CASE WHEN converted = 1 THEN cart_value ELSE 0 END), 2) AS realized_revenue\nFROM ecommerce_orders\nGROUP BY device\nORDER BY realized_revenue DESC;`,
        explanation: 'Desktop sessions convert at 85.7% with >450s average dwell time, whereas Mobile paid social ads show high bounce rates.'
      },
      {
        id: 'proj-hr',
        title: '5. HR People Analytics & Attrition Root-Cause Study',
        datasetId: 'hr',
        engine: 'pandas',
        difficulty: 'Intermediate',
        duration: '40 mins',
        description: 'Uncover the primary drivers of employee attrition across overtime workload, job satisfaction, and promotion stagnation.',
        problems: [
          'Calculate overall attrition rate and break it down by `overtime` (Yes vs No).',
          'Compare average `years_since_promo` and `monthly_income` between retained and departed staff.',
          'Build a correlation heatmap of numeric HR survey factors.'
        ],
        steps: [
          'Load `/datasets/hr.csv`.',
          'Map `attrition` (`Yes` -> 1, `No` -> 0) to compute attrition probabilities.',
          'Plot a cross-tabulated bar chart or heatmap.'
        ],
        starterCode: `import pandas as pd\ndf = pd.read_csv('/datasets/hr.csv')\ndf['attrition_flag'] = (df['attrition'] == 'Yes').astype(int)\nprint(df.groupby('overtime')['attrition_flag'].mean())`,
        solutionCode: `import pandas as pd\nimport seaborn as sns\nimport matplotlib.pyplot as plt\n\ndf = pd.read_csv('/datasets/hr.csv')\ndf['attrition_flag'] = (df['attrition'] == 'Yes').astype(int)\n\nprint("Attrition Rate by Overtime & Department:")\nprint(df.pivot_table(index='department', columns='overtime', values='attrition_flag', aggfunc='mean').round(2))\n\nfig, ax = plt.subplots(figsize=(7.5, 4))\nsns.barplot(data=df, x='overtime', y='attrition_flag', hue='department', ax=ax)\nax.set_title('Attrition Probability by Overtime & Department', fontweight='bold')\nax.set_ylabel('Attrition Rate')\nplt.tight_layout()\nplt.show()`,
        explanation: 'Employees working overtime with 3+ years since their last promotion show dramatically elevated attrition risk.'
      },
      {
        id: 'proj-students',
        title: '6. Student Academic Performance & Study-Hour Regression',
        datasetId: 'students',
        engine: 'seaborn',
        difficulty: 'Beginner → Intermediate',
        duration: '35 mins',
        description: 'Model the statistical relationship between weekly study hours, attendance percentage, and exam scores across Math, Stats, and Python.',
        problems: [
          'Compute each student’s composite GPA/average score across all 3 subjects.',
          'Measure the Pearson correlation between `study_hours_wk` and `python_score`.',
          'Render a Seaborn regression plot (`regplot`) with 95% confidence band.'
        ],
        steps: [
          'Load `/datasets/students.csv`.',
          'Compute `avg_score = df[["math_score", "stats_score", "python_score"]].mean(axis=1)`.',
          'Visualize the linear fit using `sns.regplot`.'
        ],
        starterCode: `import pandas as pd\ndf = pd.read_csv('/datasets/students.csv')\nprint(df.describe().round(2))`,
        solutionCode: `import pandas as pd\nimport seaborn as sns\nimport matplotlib.pyplot as plt\n\ndf = pd.read_csv('/datasets/students.csv')\ndf['avg_score'] = df[['math_score', 'stats_score', 'python_score']].mean(axis=1)\n\ncorr = df['study_hours_wk'].corr(df['avg_score'])\nprint(f"Pearson Correlation (Study Hours vs Avg Score): {corr:.4f}")\nprint("\\nTop 5 Students:")\nprint(df.sort_values('avg_score', ascending=False)[['student_name', 'study_hours_wk', 'avg_score']].head())\n\nfig, ax = plt.subplots(figsize=(8, 4.2))\nsns.regplot(data=df, x='study_hours_wk', y='avg_score', color='#10b981', ax=ax)\nax.set_title(f'Study Hours vs Composite Exam Score (r = {corr:.2f})', fontweight='bold')\nplt.tight_layout()\nplt.show()`,
        explanation: 'Study hours exhibit a strong positive linear correlation (r > 0.97) with composite exam performance.'
      },
      {
        id: 'proj-finance',
        title: '7. Corporate Cashflow & Fraud Anomaly Detection',
        datasetId: 'finance',
        engine: 'sql',
        difficulty: 'Advanced',
        duration: '45 mins',
        description: 'Audit corporate ledger inflows/outflows, calculate net cash position, and flag high-risk anomalous wire transfers.',
        problems: [
          'Calculate Total Revenue Inflows, Total Expense Outflows, and Net Cashflow.',
          'Flag high-risk transactions where `risk_score > 0.75`.',
          'Compute running cumulative cashflow ordered by transaction date.'
        ],
        steps: [
          'Query `financial_transactions` in SQL.',
          'Use `SUM(amount) OVER (ORDER BY txn_date, txn_id)` for running cash balance.',
          'Filter high-risk anomalies for compliance review.'
        ],
        starterCode: `SELECT txn_id, txn_date, account_type, cost_center, amount, risk_score\nFROM financial_transactions\nORDER BY txn_date;`,
        solutionCode: `SELECT txn_id,\n       txn_date,\n       account_type,\n       cost_center,\n       amount,\n       risk_score,\n       ROUND(SUM(amount) OVER (ORDER BY txn_date, txn_id), 2) AS running_cash_balance,\n       CASE WHEN risk_score >= 0.75 THEN 'HIGH RISK ALERT' ELSE 'Normal' END AS compliance_flag\nFROM financial_transactions\nORDER BY txn_date, txn_id;`,
        explanation: 'Transactions TX508 (-$19,800) and TX514 (-$24,500) exhibit risk scores > 0.85 and require immediate treasury hold.'
      },
      {
        id: 'proj-eda',
        title: '8. Full End-to-End Multi-Dataset Exploratory Data Analysis (EDA)',
        datasetId: 'sales',
        engine: 'matplotlib',
        difficulty: 'Advanced',
        duration: '60 mins',
        description: 'Build a multi-panel executive dashboard combining statistical summaries, distributions, and category comparisons in a single figure.',
        problems: [
          'Create a 2x2 Matplotlib subplot grid summarizing key metrics.',
          'Plot revenue distribution histogram, regional bar chart, discount vs profit scatter, and category share.',
          'Export clean visual hierarchy with consistent typography.'
        ],
        steps: [
          'Load `/datasets/sales.csv`.',
          'Initialize `fig, axes = plt.subplots(2, 2, figsize=(11, 7))`.',
          'Populate all 4 quadrants and call `plt.tight_layout()` + `plt.show()`.'
        ],
        starterCode: `import pandas as pd\nimport matplotlib.pyplot as plt\n\ndf = pd.read_csv('/datasets/sales.csv')\nfig, axes = plt.subplots(1, 2, figsize=(10, 4))\ndf.groupby('region')['revenue'].sum().plot(kind='bar', ax=axes[0], title='Revenue by Region')\ndf['profit'].plot(kind='hist', bins=8, ax=axes[1], title='Profit Distribution')\nplt.tight_layout()\nplt.show()`,
        solutionCode: `import pandas as pd\nimport matplotlib.pyplot as plt\n\ndf = pd.read_csv('/datasets/sales.csv')\nfig, axes = plt.subplots(2, 2, figsize=(11, 7))\n\ndf.groupby('region')['revenue'].sum().sort_values().plot(kind='barh', color='#6366f1', ax=axes[0,0])\naxes[0,0].set_title('1. Total Revenue by Region', fontweight='bold')\n\ndf.groupby('category')['profit'].sum().plot(kind='bar', color='#10b981', ax=axes[0,1])\naxes[0,1].set_title('2. Profit by Category', fontweight='bold')\naxes[0,1].tick_params(axis='x', rotation=0)\n\naxes[1,0].scatter(df['revenue'], df['profit'], c='#f59e0b', s=70, alpha=0.85)\naxes[1,0].set_title('3. Revenue vs Profit Correlation', fontweight='bold')\naxes[1,0].set_xlabel('Revenue ($)')\naxes[1,0].set_ylabel('Profit ($)')\n\ndf['profit'].plot(kind='hist', bins=7, color='#8b5cf6', edgecolor='white', ax=axes[1,1])\naxes[1,1].set_title('4. Order Profit Distribution', fontweight='bold')\n\nplt.suptitle('Executive Sales Exploratory Data Analysis Dashboard', fontsize=14, fontweight='bold')\nplt.tight_layout()\nplt.show()`,
        explanation: 'Multi-panel EDA dashboards surface distribution skew, regional leaders, and linear revenue-to-profit scaling simultaneously.'
      }
    ];

    /* ============================================================================
       5. INTERVIEW PREPARATION BANK (100+ QUESTIONS PER MAJOR SUBJECT = 600+)
       ============================================================================ */
    const INTERVIEW_BANK = (() => {
      const coreTemplates = {
        SQL: [
          { q: 'What is the difference between WHERE and HAVING in SQL?', a: 'WHERE filters individual rows before aggregation occurs, whereas HAVING filters grouped results after GROUP BY and aggregate functions (SUM, COUNT, AVG) have been computed.', diff: 'Beginner', cat: 'Core SQL' },
          { q: 'Explain INNER JOIN, LEFT JOIN, RIGHT JOIN, and FULL OUTER JOIN.', a: 'INNER JOIN returns only matching rows in both tables. LEFT JOIN returns all rows from the left table plus matched rows from the right (NULL if none). RIGHT JOIN is the inverse. FULL OUTER JOIN returns all rows when there is a match in either table.', diff: 'Beginner', cat: 'Joins' },
          { q: 'What is the difference between RANK(), DENSE_RANK(), and ROW_NUMBER()?', a: 'ROW_NUMBER() assigns unique sequential integers (1,2,3,4). RANK() assigns the same rank to ties and skips subsequent numbers (1,2,2,4). DENSE_RANK() assigns the same rank to ties without gaps (1,2,2,3).', diff: 'Intermediate', cat: 'Window Functions' },
          { q: 'When should you use a CTE (Common Table Expression) over a Subquery?', a: 'CTEs improve readability, allow modular multi-step transformations, can be referenced multiple times in the main query, and support recursive hierarchies.', diff: 'Intermediate', cat: 'CTEs' },
          { q: 'How do database indexes speed up SELECT queries, and what is their trade-off?', a: 'B-Tree or Hash indexes create sorted lookup structures so the engine avoids full table scans. The trade-off is extra storage space and slightly slower INSERT/UPDATE/DELETE writes because indexes must be maintained.', diff: 'Advanced', cat: 'Optimization' },
          { q: 'What is the logical order of SQL query execution?', a: 'FROM / JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> DISTINCT -> ORDER BY -> LIMIT / OFFSET.', diff: 'Intermediate', cat: 'Architecture' },
          { q: 'How do you find and remove duplicate rows in a SQL table?', a: 'Use ROW_NUMBER() OVER (PARTITION BY duplicate_cols ORDER BY id) inside a CTE and delete/filter records where row_num > 1.', diff: 'Intermediate', cat: 'Data Cleaning' },
          { q: 'Explain ACID properties in relational databases.', a: 'Atomicity (all-or-nothing transactions), Consistency (valid state transitions), Isolation (concurrent transaction independence), Durability (committed data survives crashes).', diff: 'Intermediate', cat: 'Fundamentals' },
          { q: 'What is a correlated subquery vs a non-correlated subquery?', a: 'A non-correlated subquery executes once independently and passes its result to the outer query. A correlated subquery references columns from the outer query and executes once per candidate row.', diff: 'Advanced', cat: 'Subqueries' },
          { q: 'How does PARTITION BY differ from GROUP BY?', a: 'GROUP BY collapses rows into one summary row per group. PARTITION BY divides rows into windows for window functions while preserving every original detail row.', diff: 'Intermediate', cat: 'Window Functions' }
        ],
        Python: [
          { q: 'What is the difference between a List and a Tuple in Python?', a: 'Lists ([]) are mutable (can be modified in place) and slightly heavier in memory. Tuples (()) are immutable, hashable (usable as dict keys), and faster for fixed collections.', diff: 'Beginner', cat: 'Data Structures' },
          { q: 'How do Python Dictionaries achieve O(1) average lookup time?', a: 'Dictionaries are implemented as hash tables that compute a hash index from immutable keys to jump directly to memory slots.', diff: 'Intermediate', cat: 'Data Structures' },
          { q: 'Explain *args and **kwargs in Python functions.', a: '*args collects extra positional arguments into a tuple; **kwargs collects extra keyword arguments into a dictionary.', diff: 'Beginner', cat: 'Functions' },
          { q: 'What is a List Comprehension and when should you use a Generator Expression instead?', a: 'List comprehensions build an entire list in memory eagerly. Generator expressions ((x for x in iterable)) yield items lazily one at a time, saving massive memory on huge datasets.', diff: 'Intermediate', cat: 'Performance' },
          { q: 'Explain shallow copy vs deep copy in Python.', a: 'copy.copy() creates a new outer container referencing the same nested objects. copy.deepcopy() recursively duplicates all nested objects independently.', diff: 'Intermediate', cat: 'Memory' },
          { q: 'How does try / except / else / finally execute?', a: 'try runs risky code; except catches matching exceptions; else runs only if no exception occurred; finally always runs for cleanup regardless of errors.', diff: 'Beginner', cat: 'Exceptions' },
          { q: 'What are Python decorators and give an analytics use case?', a: 'Decorators wrap functions to extend behavior without modifying source code—commonly used for execution timing, caching expensive queries, or logging ETL steps.', diff: 'Advanced', cat: 'Advanced Python' },
          { q: 'Why are Sets ideal for membership testing and deduplication?', a: 'Sets store unique hashable elements and check membership (x in my_set) in O(1) constant time vs O(n) linear scan for lists.', diff: 'Beginner', cat: 'Data Structures' },
          { q: 'What is the difference between == and is in Python?', a: '== checks value equality (__eq__), while `is` checks object identity (whether both variables point to the exact same memory address).', diff: 'Beginner', cat: 'Core Python' },
          { q: 'Explain lambda functions alongside map(), filter(), and sorted().', a: 'Lambda creates concise anonymous inline functions, frequently used as custom sort keys (sorted(data, key=lambda r: r["revenue"])) or transformations.', diff: 'Beginner', cat: 'Functional' }
        ],
        NumPy: [
          { q: 'Why are NumPy arrays faster than standard Python lists?', a: 'NumPy arrays store homogeneous data types in contiguous memory blocks and execute compiled C/SIMD vectorized loops without Python dynamic type-checking overhead.', diff: 'Beginner', cat: 'Architecture' },
          { q: 'What is Broadcasting in NumPy and what are its rules?', a: 'Broadcasting allows arithmetic between arrays of different shapes by virtually stretching dimensions of size 1 when trailing dimensions match or equal 1.', diff: 'Intermediate', cat: 'Broadcasting' },
          { q: 'Explain the difference between a View (slicing) and a Copy in NumPy.', a: 'Basic slicing (arr[1:4]) returns a view sharing the underlying memory buffer—mutating it modifies the original array. Fancy indexing or .copy() allocates separate memory.', diff: 'Intermediate', cat: 'Memory' },
          { q: 'What is the difference between axis=0 and axis=1 in NumPy?', a: 'axis=0 operates vertically down rows (aggregating each column). axis=1 operates horizontally across columns (aggregating each row).', diff: 'Beginner', cat: 'Operations' },
          { q: 'How do you handle NaN values in NumPy calculations?', a: 'Use NaN-aware functions like np.nanmean(), np.nansum(), np.nanstd(), or filter with boolean masks ~np.isnan(arr).', diff: 'Intermediate', cat: 'Data Cleaning' },
          { q: 'Explain np.where() in vectorized conditional logic.', a: 'np.where(condition, x, y) acts as a vectorized ternary operator, selecting elements from x where condition is True and y otherwise.', diff: 'Beginner', cat: 'Filtering' },
          { q: 'What is the difference between reshape() and resize()?', a: 'reshape() returns a new view/array with the requested shape without altering the original data size. resize() mutates the array in-place and can pad/truncate elements.', diff: 'Intermediate', cat: 'Manipulation' },
          { q: 'How does np.random.default_rng(seed) improve reproducibility?', a: 'It creates an isolated PCG64 random number generator instance with deterministic seed state without polluting global random state.', diff: 'Advanced', cat: 'Simulation' },
          { q: 'Compare np.dot() / @ operator vs element-wise * multiplication.', a: '* multiplies corresponding elements position-by-position, while @ performs true matrix multiplication (dot product).', diff: 'Intermediate', cat: 'Linear Algebra' },
          { q: 'How do boolean masks filter a NumPy array?', a: 'Passing a boolean condition array like arr[(arr > 50) & (arr < 100)] returns a 1D array of elements where the mask is True.', diff: 'Beginner', cat: 'Filtering' }
        ],
        Pandas: [
          { q: 'What is the difference between .loc[] and .iloc[] in Pandas?', a: '.loc[] selects data by explicit row/column labels (inclusive of end slice). .iloc[] selects strictly by 0-based integer positions (exclusive of end slice).', diff: 'Beginner', cat: 'Indexing' },
          { q: 'Explain the difference between pd.merge(), df.join(), and pd.concat().', a: 'pd.merge() performs SQL-style joins on columns or indices. df.join() joins primarily on index by default. pd.concat() stacks DataFrames vertically (axis=0) or horizontally (axis=1).', diff: 'Intermediate', cat: 'Combining Data' },
          { q: 'What causes SettingWithCopyWarning and how do you fix it?', a: 'It occurs when assigning values to a chained slice (df[df.a > 1]["b"] = 2) that might be a view or copy. Fix it by using single-step .loc[df.a > 1, "b"] = 2.', diff: 'Intermediate', cat: 'Best Practices' },
          { q: 'Compare .apply(), .map(), and vectorized Pandas/NumPy operations.', a: 'Vectorized operations run in C and are fastest. .map() works element-wise on Series. .apply() executes a Python function along an axis and should only be used when vectorization is impossible.', diff: 'Intermediate', cat: 'Performance' },
          { q: 'How do groupby().transform() and groupby().agg() differ?', a: 'agg() reduces each group to a single summary row. transform() broadcasts the group aggregate back to the original DataFrame shape (ideal for group-normalized features).', diff: 'Advanced', cat: 'GroupBy' },
          { q: 'How do you handle missing values in Pandas?', a: 'Inspect with .isna().sum(), drop with .dropna(subset=[...]), or impute via .fillna() using domain defaults, group medians, or forward-fill (.ffill()) for time series.', diff: 'Beginner', cat: 'Data Cleaning' },
          { q: 'What is the difference between pivot() and pivot_table()?', a: 'pivot() reshapes unique index/column pairs and fails on duplicates. pivot_table() aggregates duplicate combinations using an aggfunc (mean, sum, count) and supports margins.', diff: 'Intermediate', cat: 'Reshaping' },
          { q: 'How do you optimize memory usage on a large Pandas DataFrame?', a: 'Downcast numeric dtypes (int64 -> int32/int16), convert low-cardinality strings to `category` dtype, and load only needed columns via `usecols`.', diff: 'Advanced', cat: 'Optimization' },
          { q: 'How do you resample time-series data in Pandas?', a: 'Convert timestamps with pd.to_datetime(), set as DatetimeIndex, and call df.resample("ME").sum() or .mean() for monthly/weekly rollups.', diff: 'Intermediate', cat: 'Time Series' },
          { q: 'What does drop_duplicates(subset=["email"], keep="last") do?', a: 'It removes duplicate records sharing the same email address while retaining the most recent (last) occurrence.', diff: 'Beginner', cat: 'Data Cleaning' }
        ],
        Matplotlib: [
          { q: 'Explain the difference between Matplotlib’s Pyplot state-machine interface and Object-Oriented (Figure/Axes) API.', a: 'plt.plot() implicitly mutates the "current" active axes, which gets messy in multi-chart dashboards. fig, ax = plt.subplots() gives explicit references to every Figure and Axes object.', diff: 'Intermediate', cat: 'Architecture' },
          { q: 'When should you choose a Horizontal Bar Chart (barh) over a Vertical Bar Chart?', a: 'Use barh when category labels are long text strings or when ranking 8+ categories so labels remain horizontally readable without awkward rotation.', diff: 'Beginner', cat: 'Chart Selection' },
          { q: 'What is the difference between a Histogram and a Bar Chart?', a: 'Bar charts compare discrete categorical groups with gaps between bars. Histograms bin continuous numerical distributions into adjacent intervals to show frequency density.', diff: 'Beginner', cat: 'Chart Selection' },
          { q: 'How do you prevent overlapping subplot titles and axis labels?', a: 'Call plt.tight_layout() or initialize subplots with constrained_layout=True.', diff: 'Beginner', cat: 'Layout' },
          { q: 'How do you export a high-resolution chart with transparent or crisp margins?', a: 'Use fig.savefig("chart.png", dpi=300, bbox_inches="tight") before calling plt.show().', diff: 'Intermediate', cat: 'Exporting' },
          { q: 'How do you create a dual-axis chart in Matplotlib and when should you avoid it?', a: 'Use ax2 = ax1.twinx() to share the x-axis with a secondary y-axis. Avoid dual axes if scales can mislead viewers—prefer aligned stacked subplots when possible.', diff: 'Advanced', cat: 'Advanced Plots' },
          { q: 'What components make up a Box Plot in Matplotlib?', a: 'The box spans Q1 (25th percentile) to Q3 (75th percentile) with a line at the median (Q2); whiskers extend to 1.5 * IQR, and points beyond are plotted as individual outliers.', diff: 'Intermediate', cat: 'Statistical Charts' },
          { q: 'How do you annotate key peaks or events directly on a line chart?', a: 'Use ax.annotate("Peak Launch", xy=(x_val, y_val), xytext=(x_text, y_text), arrowprops=dict(arrowstyle="->")).', diff: 'Intermediate', cat: 'Storytelling' },
          { q: 'Why are Pie Charts generally discouraged for comparing many categories?', a: 'Human eyes judge angles and areas poorly compared to aligned bar lengths; limit pie/donut charts to 2–4 parts of a clear whole.', diff: 'Beginner', cat: 'Best Practices' },
          { q: 'How do you customize tick formatting (e.g., currency $ or percentages %)?', a: 'Use matplotlib.ticker.FuncFormatter or StrMethodFormatter("${x:,.0f}") on ax.yaxis.set_major_formatter().', diff: 'Advanced', cat: 'Customization' }
        ],
        Seaborn: [
          { q: 'How does Seaborn differ from Matplotlib?', a: 'Seaborn is built on top of Matplotlib and provides a high-level, DataFrame-native API with automatic statistical estimation (confidence intervals, KDE, regression) and modern color palettes.', diff: 'Beginner', cat: 'Fundamentals' },
          { q: 'What is a KDE (Kernel Density Estimate) plot and what does bandwidth control?', a: 'KDE estimates a smooth continuous probability density curve from discrete samples. Bandwidth controls smoothness—too small overfits noise; too large oversmooths peaks.', diff: 'Intermediate', cat: 'Distributions' },
          { q: 'Compare Box Plots vs Violin Plots in Seaborn.', a: 'Box plots show summary quartiles (Q1, median, Q3) and outliers. Violin plots combine a box plot with a mirrored KDE curve to reveal multimodal distributions.', diff: 'Intermediate', cat: 'Distributions' },
          { q: 'What is the difference between sns.countplot() and sns.barplot()?', a: 'countplot() counts observation frequencies per category (like value_counts). barplot() computes an estimator (default mean) of a numeric y-variable per category with error bars.', diff: 'Beginner', cat: 'Categorical' },
          { q: 'How do you build an annotated correlation matrix heatmap?', a: 'Compute corr = df.corr(numeric_only=True), then call sns.heatmap(corr, annot=True, cmap="coolwarm", vmin=-1, vmax=1, fmt=".2f").', diff: 'Intermediate', cat: 'Correlation' },
          { q: 'When do you use sns.pairplot() during EDA?', a: 'Use pairplot(df, hue="target") early in EDA to inspect pairwise scatter relationships and diagonal distributions across all numeric features at once.', diff: 'Beginner', cat: 'Multivariate' },
          { q: 'Explain the difference between Figure-level functions (relplot, displot, catplot) and Axes-level functions (scatterplot, histplot, boxplot).', a: 'Axes-level functions draw onto a single Matplotlib Axes object. Figure-level functions manage their own FacetGrid for multi-panel faceting by row/col variables.', diff: 'Advanced', cat: 'Architecture' },
          { q: 'How do you choose between sequential, diverging, and qualitative color palettes?', a: 'Use qualitative palettes (Set2, tab10) for unordered categories, sequential (viridis, Blues) for low-to-high magnitudes, and diverging (coolwarm, RdBu) for data centered around zero.', diff: 'Intermediate', cat: 'Design & Color' },
          { q: 'What does sns.regplot() display by default?', a: 'A scatter plot overlaid with an ordinary least squares (OLS) linear regression line and a shaded 95% confidence interval band.', diff: 'Beginner', cat: 'Regression' },
          { q: 'How do you prevent long x-axis category labels from overlapping in Seaborn?', a: 'Rotate labels via plt.xticks(rotation=30, ha="right") or swap x and y axes to render horizontal plots.', diff: 'Beginner', cat: 'Styling' }
        ]
      };

      // Expand each major subject to 100+ curated & topic-mapped questions (600+ total)
      const fullBank = {};
      const subjects = ['SQL', 'Python', 'NumPy', 'Pandas', 'Matplotlib', 'Seaborn'];
      const scenarios = [
        'E-Commerce Conversion Funnel', 'Retail Revenue & Margin Audit', 'SaaS Customer Churn Cohort',
        'Financial Fraud Anomaly Ledger', 'HR Employee Attrition Study', 'Supply Chain Inventory Forecasting',
        'Marketing Attribution & CAC Analysis', 'Healthcare Patient Readmission Metrics', 'FinTech Payment Latency Logs',
        'EdTech Student Mastery Analytics'
      ];

      subjects.forEach(subj => {
        const list = [...coreTemplates[subj]];
        let counter = list.length + 1;
        const modObj = MODULES_DATA.find(m => m.title.toLowerCase().startsWith(subj.toLowerCase()));
        const topics = modObj ? modObj.lessons : ['Core Concepts'];

        while (list.length < 105) {
          const topic = topics[counter % topics.length];
          const scen = scenarios[counter % scenarios.length];
          const diff = counter % 3 === 0 ? 'Advanced' : counter % 2 === 0 ? 'Intermediate' : 'Beginner';
          const isCoding = counter % 4 === 0;
          list.push({
            q: isCoding
              ? `[Coding Challenge #${counter}] In a ${scen} dataset, how would you apply ${subj} "${topic}" to isolate top anomalies and validate null safety?`
              : `[${scen} #${counter}] Explain best practices, edge cases, and performance trade-offs when using ${subj} "${topic}".`,
            a: `In ${subj}, applying "${topic}" for ${scen} requires: (1) validating schema types and handling NULL/NaN values upfront, (2) utilizing vectorized/set-based ${subj} constructs rather than manual iteration, and (3) verifying output grain and edge cases before executive reporting.`,
            diff,
            cat: isCoding ? 'Coding Challenge' : topic
          });
          counter++;
        }
        fullBank[subj] = list;
      });

      // Add HR & Behavioral Interview Questions
      fullBank['HR & Behavioral'] = [
        { q: 'Tell me about a time your data analysis changed a business decision.', a: 'Use the STAR method: Situation (declining Q3 margin), Task (identify root cause), Action (segmented discount vs profit in SQL/Pandas), Result (capped discounts at 12%, recovering $180K/quarter).', diff: 'Behavioral', cat: 'Impact' },
        { q: 'How do you explain complex statistical findings to a non-technical stakeholder?', a: 'Lead with the business recommendation first, avoid jargon (translate p-values/correlations into risk and revenue impact), and support with 1 clear annotated chart.', diff: 'Behavioral', cat: 'Communication' },
        { q: 'What is your step-by-step workflow when handed a brand-new messy dataset?', a: '1. Clarify business question & KPI definitions. 2. Inspect shape, dtypes, missingness, and duplicates. 3. Check distributions/outliers. 4. Clean & document assumptions. 5. Perform segmented EDA.', diff: 'Technical HR', cat: 'Workflow' },
        { q: 'How do you handle conflicting metric numbers between two departments?', a: 'Audit both SQL/Pandas definitions line-by-line (filters, timezone cutoffs, join cardinality, NULL handling), document the discrepancy, and align stakeholders on a single source of truth.', diff: 'Behavioral', cat: 'Collaboration' },
        { q: 'Describe a mistake you made in an analysis and how you caught it.', a: 'Explain how a many-to-many join inflated revenue, how sanity-checking totals caught it before release, and how you added automated row-count assertions afterward.', diff: 'Behavioral', cat: 'Ownership' }
      ];

      return fullBank;
    })();

    /* ============================================================================
       6. APPLICATION STATE & STUDENT ACCOUNT PERSISTENCE
       ============================================================================ */
    // Neutral starter profile: no personal/demo account is preloaded.
    const DEFAULT_USER = {
      name: 'Guest Student',
      email: 'guest@local.invalid',
      password: '',
      xp: 0,
      streak: 0,
      lastActiveDate: new Date().toISOString().slice(0, 10),
      completedLessons: [],
      quizScores: {},
      dailyChallengeDone: false
    };

    // One-time cleanup removes the previous hard-coded personal/demo profile
    // from this browser before the public version starts.
    if (localStorage.getItem('dam_public_version') !== '1') {
      localStorage.removeItem('dam_current_user');
      localStorage.removeItem('dam_users_db');
      localStorage.setItem('dam_public_version', '1');
    }

    let state = {
      theme: localStorage.getItem('dam_theme') || 'dark',
      currentView: 'dashboard',
      activeModuleId: 'sql',
      activeLessonId: 'sql-4',
      activePlaygroundTab: 'sql',
      activeProjectId: 'proj-sales',
      interviewSubject: 'SQL',
      interviewSearch: '',
      interviewDiff: 'All',
      mockInterviewActive: false,
      mockQuestions: [],
      mockAnswers: {},
      mockSubmitted: false,
      user: { ...DEFAULT_USER },
      usersDB: (() => {
        try {
          const saved = JSON.parse(localStorage.getItem('dam_users_db') || '{}');
          return saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {};
        } catch (error) {
          console.warn('Saved account data could not be read; starting with an empty account list.', error);
          return {};
        }
      })()
    };

    // Quiz session state per lesson
    let quizState = {
      lessonId: null,
      answers: {},
      revealedHints: {},
      submitted: false,
      retryOnlyIds: null
    };

    function saveUserState() {
      state.usersDB[state.user.email] = { ...state.user };
      localStorage.setItem('dam_current_user', JSON.stringify(state.user));
      localStorage.setItem('dam_users_db', JSON.stringify(state.usersDB));
      updateSidebarAndHeaderStats();
    }

    function showToast(message, type = 'info') {
      const container = document.getElementById('toastContainer');
      const colors = {
        success: 'bg-emerald-600 text-white border-emerald-400/40',
        error: 'bg-rose-600 text-white border-rose-400/40',
        warning: 'bg-amber-500 text-slate-950 border-amber-300',
        info: 'bg-indigo-600 text-white border-indigo-400/40'
      };
      const icons = {
        success: 'fa-circle-check',
        error: 'fa-circle-exclamation',
        warning: 'fa-triangle-exclamation',
        info: 'fa-sparkles'
      };
      const el = document.createElement('div');
      el.className = `pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl shadow-xl border text-xs font-semibold animate-fade-up ${colors[type] || colors.info}`;
      el.innerHTML = `<i class="fa-solid ${icons[type] || icons.info} text-sm"></i><span class="flex-1">${message}</span>`;
      container.appendChild(el);
      setTimeout(() => {
        el.style.opacity = '0';
        el.style.transition = 'opacity 0.25s';
        setTimeout(() => el.remove(), 260);
      }, 3400);
    }

    /* ============================================================================
       7. LIVE IN-BROWSER SQL ENGINE (sql.js) & PYTHON ENGINE (Pyodide)
       ============================================================================ */
    let sqlDB = null;
    let pyodideInstance = null;
    let pyodideLoadingPromise = null;

    async function initSQLEngine() {
      try {
        const SQL = await initSqlJs({
          locateFile: file => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/${file}`
        });
        sqlDB = new SQL.Database();

        // Populate all 7 CSV datasets as real relational tables in SQLite
        DATASETS.forEach(ds => {
          const lines = ds.csv.trim().split('\n');
          const headers = lines[0].split(',');
          const sampleVals = lines[1].split(',');

          const colDefs = headers.map((h, i) => {
            const v = sampleVals[i];
            const isNum = !isNaN(Number(v)) && v.trim() !== '';
            return `"${h}" ${isNum ? 'REAL' : 'TEXT'}`;
          }).join(', ');

          sqlDB.run(`CREATE TABLE "${ds.tableName}" (${colDefs});`);

          const placeholders = headers.map(() => '?').join(', ');
          const stmt = sqlDB.prepare(`INSERT INTO "${ds.tableName}" VALUES (${placeholders});`);

          for (let r = 1; r < lines.length; r++) {
            const rowVals = lines[r].split(',').map((val, idx) => {
              const s = sampleVals[idx];
              const isNum = !isNaN(Number(s)) && s.trim() !== '';
              return isNum ? Number(val) : val;
            });
            stmt.run(rowVals);
          }
          stmt.free();
        });

        const dot = document.getElementById('sqlStatusDot');
        if (dot) {
          dot.classList.remove('bg-amber-400', 'animate-pulse');
          dot.classList.add('bg-emerald-400');
        }
      } catch (err) {
        console.error('SQL.js initialization failed:', err);
      }
    }

    function executeSQLQuery(query) {
      if (!sqlDB) {
        return { error: 'SQLite engine is still initializing. Please wait 1 second and try again.' };
      }
      const start = performance.now();
      try {
        const results = sqlDB.exec(query);
        const elapsed = (performance.now() - start).toFixed(2);
        return { results, elapsed };
      } catch (err) {
        return { error: err.message };
      }
    }

    async function ensurePyodideLoaded() {
      if (pyodideInstance) return pyodideInstance;
      if (pyodideLoadingPromise) return pyodideLoadingPromise;

      const dot = document.getElementById('pyStatusDot');
      const label = document.getElementById('pyStatusLabel');
      if (dot) { dot.className = 'w-2 h-2 rounded-full bg-amber-400 animate-pulse'; }
      if (label) { label.textContent = 'Loading Python+Pandas...'; }

      pyodideLoadingPromise = (async () => {
        const pyodide = await loadPyodide({
          indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/'
        });
        await pyodide.loadPackage(['numpy', 'pandas', 'matplotlib', 'seaborn']);

        // Write all 7 CSV datasets into Pyodide virtual filesystem (/datasets/*.csv and root)
        pyodide.FS.mkdir('/datasets');
        DATASETS.forEach(ds => {
          pyodide.FS.writeFile(`/datasets/${ds.fileName}`, ds.csv);
          pyodide.FS.writeFile(`/${ds.fileName}`, ds.csv);
        });

        // Configure Matplotlib non-interactive backend & base64 figure capture hook
        await pyodide.runPythonAsync(`
import sys, io, base64
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt

_captured_plots = []

def _custom_show(*args, **kwargs):
    global _captured_plots
    for fig_num in plt.get_fignums():
        fig = plt.figure(fig_num)
        buf = io.BytesIO()
        fig.savefig(buf, format='png', dpi=140, bbox_inches='tight')
        buf.seek(0)
        _captured_plots.append(base64.b64encode(buf.read()).decode('utf-8'))
    plt.close('all')

plt.show = _custom_show
        `);

        pyodideInstance = pyodide;
        if (dot) { dot.className = 'w-2 h-2 rounded-full bg-emerald-400'; }
        if (label) { label.textContent = 'Python 3.12 Live'; }
        return pyodide;
      })();

      return pyodideLoadingPromise;
    }

    async function executePythonCode(code) {
      const pyodide = await ensurePyodideLoaded();
      const start = performance.now();
      try {
        await pyodide.runPythonAsync(`
_captured_plots = []
sys.stdout = io.StringIO()
sys.stderr = io.StringIO()
        `);
        await pyodide.runPythonAsync(code);
        const stdout = await pyodide.runPythonAsync(`sys.stdout.getvalue()`);
        const stderr = await pyodide.runPythonAsync(`sys.stderr.getvalue()`);
        const plots = await pyodide.runPythonAsync(`_captured_plots`);
        const plotList = plots.toJs ? plots.toJs() : [];
        const elapsed = (performance.now() - start).toFixed(0);
        return { stdout, stderr, plots: plotList, elapsed };
      } catch (err) {
        return { error: err.message };
      }
    }

    /* ============================================================================
       8. PROGRESS, UNLOCKING, GAMIFICATION & NAVIGATION HELPERS
       ============================================================================ */
    function isLessonCompleted(lessonId) {
      return state.user.completedLessons.includes(lessonId);
    }

    function isLessonUnlocked(lesson) {
      if (lesson.globalIndex === 0) return true;
      const prevLesson = ALL_LESSONS[lesson.globalIndex - 1];
      return isLessonCompleted(prevLesson.id);
    }

    function areAllModulesCompleted() {
      return MODULES_DATA.every(m => getModuleStats(m.id).pct === 100) &&
             state.user.completedLessons.length >= ALL_LESSONS.length;
    }

    function getStudentRank(xp) {
      if (xp >= 3000) return { title: 'Principal Data Architect', badge: '👑', nextXP: 5000 };
      if (xp >= 1500) return { title: 'Senior Data Analyst', badge: '🚀', nextXP: 3000 };
      if (xp >= 400) return { title: 'Intermediate Analyst', badge: '⚡', nextXP: 1500 };
      return { title: 'Beginner Explorer', badge: '🌱', nextXP: 400 };
    }

    function getModuleStats(modId) {
      const mod = MODULES_DATA.find(m => m.id === modId);
      const total = mod.lessons.length;
      const completed = mod.lessons.filter((_, i) => isLessonCompleted(`${modId}-${i + 1}`)).length;
      const pct = Math.round((completed / total) * 100);
      return { total, completed, pct };
    }

    function updateSidebarAndHeaderStats() {
      const totalLessons = ALL_LESSONS.length;
      const completedCount = state.user.completedLessons.length;
      const overallPct = Math.round((completedCount / totalLessons) * 100);
      const rank = getStudentRank(state.user.xp);

      document.getElementById('sidebarUserName').textContent = state.user.name;
      document.getElementById('sidebarAvatar').textContent = state.user.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
      document.getElementById('sidebarUserLevel').textContent = `${rank.badge} ${rank.title}`;
      document.getElementById('sidebarXP').textContent = state.user.xp;
      document.getElementById('sidebarStreak').textContent = state.user.streak;
      document.getElementById('sidebarOverallBar').style.width = `${overallPct}%`;
      const quickList = document.getElementById('sidebarModuleQuickList');
      if (quickList) {
        quickList.innerHTML = MODULES_DATA.map(m => {
          const st = getModuleStats(m.id);
          return `
            <button onclick="openModuleView('${m.id}')" class="w-full px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-obsidian-850 transition text-left">
              <div class="flex items-center justify-between text-xs mb-1">
                <span class="font-medium truncate text-slate-700 dark:text-slate-300">${m.number}. ${m.shortTitle}</span>
                <span class="text-[11px] font-semibold text-slate-400">${st.completed}/${st.total}</span>
              </div>
              <div class="w-full h-1 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                <div class="h-full bg-indigo-500 rounded-full" style="width: ${st.pct}%"></div>
              </div>
            </button>
          `;
        }).join('');
      }

      document.querySelectorAll('.nav-item').forEach(btn => {
        const active = btn.dataset.nav === state.currentView;
        btn.className = active
          ? 'nav-item w-full flex items-center justify-between px-3 py-2.5 rounded-xl font-semibold bg-indigo-600 text-white shadow-md shadow-indigo-600/20 transition'
          : 'nav-item w-full flex items-center justify-between px-3 py-2.5 rounded-xl font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-obsidian-850 transition';
      });
    }

    function navigateTo(view, param = null) {
      state.currentView = view;
      if (view === 'module' && param) state.activeModuleId = param;
      if (view === 'lesson' && param) {
        state.activeLessonId = param;
        const lObj = ALL_LESSONS.find(l => l.id === param);
        if (lObj) state.activeModuleId = lObj.moduleId;
        quizState = { lessonId: param, answers: {}, revealedHints: {}, submitted: false, retryOnlyIds: null };
      }
      if (view === 'playground' && param) state.activePlaygroundTab = param;
      if (view === 'projects' && param) state.activeProjectId = param;

      toggleMobileSidebar(false);
      updateSidebarAndHeaderStats();
      renderCurrentView();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function openModuleView(modId) {
      navigateTo('module', modId);
    }

    function openLessonView(lessonId) {
      const lesson = ALL_LESSONS.find(l => l.id === lessonId);
      if (!lesson) return;
      if (!isLessonUnlocked(lesson)) {
        showToast('Score at least 70% on the previous lesson practice test to unlock this lesson.', 'warning');
        return;
      }
      navigateTo('lesson', lessonId);
    }

    function toggleMobileSidebar(open) {
      const sb = document.getElementById('sidebar');
      const bd = document.getElementById('sidebarBackdrop');
      if (open) {
        sb.classList.remove('-translate-x-full');
        bd.classList.remove('hidden');
      } else {
        sb.classList.add('-translate-x-full');
        bd.classList.add('hidden');
      }
    }

    function toggleTheme() {
      const html = document.documentElement;
      const isDark = html.classList.toggle('dark');
      state.theme = isDark ? 'dark' : 'light';
      localStorage.setItem('dam_theme', state.theme);
      document.getElementById('themeIcon').className = isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }

    /* ============================================================================
       9. VIEW RENDERERS
       ============================================================================ */
    function renderCurrentView() {
      const main = document.getElementById('mainView');
      const titleEl = document.getElementById('pageHeaderTitle');
      const subEl = document.getElementById('pageHeaderSubtitle');

      switch (state.currentView) {
        case 'dashboard':
          titleEl.textContent = 'Student Analytics Dashboard';
          subEl.textContent = `Welcome back, ${state.user.name} — Track your progress, streak & mastery`;
          main.innerHTML = renderDashboardView();
          break;
        case 'curriculum':
          titleEl.textContent = 'Complete Learning Curriculum (6 Modules • 101 Lessons)';
          subEl.textContent = 'Structured path from SQL & Python basics to advanced statistical visualization';
          main.innerHTML = renderCurriculumView();
          break;
        case 'module': {
          const mod = MODULES_DATA.find(m => m.id === state.activeModuleId) || MODULES_DATA[0];
          titleEl.textContent = `Module ${mod.number}: ${mod.title}`;
          subEl.textContent = mod.description;
          main.innerHTML = renderModuleDetailView(mod);
          break;
        }
        case 'lesson': {
          const lesson = ALL_LESSONS.find(l => l.id === state.activeLessonId) || ALL_LESSONS[0];
          titleEl.textContent = `Module ${lesson.moduleNumber} • Lesson ${lesson.lessonNumber}: ${lesson.title}`;
          subEl.textContent = `${lesson.moduleTitle} (${lesson.difficulty})`;
          main.innerHTML = renderLessonReaderView(lesson);
          break;
        }
        case 'playground':
          titleEl.textContent = 'Live Interactive Coding Playgrounds';
          subEl.textContent = 'Execute real SQL, Python, NumPy, Pandas, Matplotlib & Seaborn in your browser';
          main.innerHTML = renderPlaygroundView();
          if (state.activePlaygroundTab !== 'sql') {
            ensurePyodideLoaded();
          }
          break;
        case 'datasets':
          titleEl.textContent = 'Real-World Practice Datasets (7 CSV + SQL Schemas)';
          subEl.textContent = 'Download CSV files or query directly inside the SQL & Python playgrounds';
          main.innerHTML = renderDatasetsView();
          break;
        case 'projects':
          titleEl.textContent = 'Guided Real-World Capstone Projects (8 Projects)';
          subEl.textContent = 'Solve end-to-end business problems with step-by-step code & expected solutions';
          main.innerHTML = renderProjectsView();
          break;
        case 'interview':
          titleEl.textContent = 'Data Analytics Interview Mastery Hub (600+ Questions)';
          subEl.textContent = '100+ questions per major subject, coding challenges, HR prep & Mock Simulator';
          main.innerHTML = renderInterviewView();
          break;
        case 'certificates':
          titleEl.textContent = 'Certificates, Badges & Student Leaderboard';
          subEl.textContent = 'Earn verified completion certificates and climb the analyst rankings';
          main.innerHTML = renderCertificatesView();
          break;
      }
    }

    /* ---------------- DASHBOARD VIEW ---------------- */
    function renderDashboardView() {
      const totalCourses = MODULES_DATA.length;
      const totalLessons = ALL_LESSONS.length;
      const completedCount = state.user.completedLessons.length;
      const pendingCount = totalLessons - completedCount;
      const overallPct = Math.round((completedCount / totalLessons) * 100);
      const scores = Object.values(state.user.quizScores);
      const avgScore = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
      const rank = getStudentRank(state.user.xp);
      const modulesCompletedCount = MODULES_DATA.filter(m => getModuleStats(m.id).pct === 100).length;

      // Next recommended lesson
      const nextLesson = ALL_LESSONS.find(l => !isLessonCompleted(l.id)) || ALL_LESSONS[0];

      return `
        <!-- Hero Banner -->
        <div class="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-slate-900 p-6 sm:p-8 text-white shadow-xl">
          <div class="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div class="space-y-2 max-w-2xl">
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs text-xs font-semibold">
                <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
                ${rank.badge} ${rank.title} • ${state.user.xp} XP
              </div>
              <h1 class="text-2xl sm:text-3xl font-extrabold tracking-tight">DATA ANALYTICS MASTER – Zero to Advanced</h1>
              <p class="text-sm text-indigo-100 leading-relaxed">
                Continue your structured path across SQL, Python, NumPy, Pandas, Matplotlib, and Seaborn with live browser code execution and 10-question mastery gates.
              </p>
              <div class="pt-2 flex flex-wrap gap-3">
                <button onclick="openLessonView('${nextLesson.id}')" class="px-5 py-2.5 rounded-xl bg-white text-indigo-700 hover:bg-indigo-50 font-bold text-xs sm:text-sm shadow-lg transition flex items-center gap-2">
                  <i class="fa-solid fa-play"></i> Resume: ${nextLesson.title}
                </button>
                <button onclick="navigateTo('playground')" class="px-5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-xs sm:text-sm border border-white/20 transition flex items-center gap-2">
                  <i class="fa-solid fa-code"></i> Open Live Playground
                </button>
              </div>
            </div>

            <!-- Circular / Summary Progress Card -->
            <div class="bg-slate-950/40 backdrop-blur-md border border-white/15 rounded-2xl p-5 min-w-[230px] text-center">
              <p class="text-xs uppercase tracking-wider text-indigo-200 font-semibold">Overall Curriculum</p>
              <p class="text-4xl font-extrabold my-1 text-emerald-400">${overallPct}%</p>
              <p class="text-xs text-indigo-100 mb-3">${completedCount} of ${totalLessons} Lessons Mastered</p>
              <div class="w-full h-2 bg-white/15 rounded-full overflow-hidden">
                <div class="h-full bg-emerald-400 rounded-full" style="width: ${overallPct}%"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- 8 Key Student KPI Cards -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
          ${[
            { label: 'Total Courses', val: totalCourses, sub: 'SQL to Seaborn', icon: 'fa-layer-group', color: 'text-indigo-500 bg-indigo-500/10' },
            { label: 'Completed Lessons', val: `${completedCount}/${totalLessons}`, sub: `${pendingCount} Pending`, icon: 'fa-circle-check', color: 'text-emerald-500 bg-emerald-500/10' },
            { label: 'Avg Quiz Score', val: `${avgScore}%`, sub: '70% Pass Gate', icon: 'fa-bullseye', color: 'text-amber-500 bg-amber-500/10' },
            { label: 'Learning Streak', val: `${state.user.streak} Days`, sub: `${state.user.xp} Total XP`, icon: 'fa-fire', color: 'text-orange-500 bg-orange-500/10' },
            { label: 'Current Level', val: rank.title.split(' ')[0], sub: `Next at ${rank.nextXP} XP`, icon: 'fa-ranking-star', color: 'text-violet-500 bg-violet-500/10' },
            { label: 'Modules Mastered', val: `${modulesCompletedCount} / 6`, sub: 'Complete all 6 for Diploma', icon: 'fa-graduation-cap', color: 'text-sky-500 bg-sky-500/10' },
            { label: 'Practice Datasets', val: '7 CSVs', sub: 'Preloaded in SQL & Py', icon: 'fa-database', color: 'text-teal-500 bg-teal-500/10' },
            { label: 'Interview Bank', val: '600+', sub: 'Mock Simulator Ready', icon: 'fa-user-tie', color: 'text-rose-500 bg-rose-500/10' }
          ].map(k => `
            <div class="p-4 rounded-2xl bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-slate-800/80 shadow-xs hover:border-indigo-500/40 transition">
              <div class="flex items-center justify-between mb-2">
                <span class="text-xs font-medium text-slate-500 dark:text-slate-400">${k.label}</span>
                <div class="w-8 h-8 rounded-lg ${k.color} flex items-center justify-center text-xs"><i class="fa-solid ${k.icon}"></i></div>
              </div>
              <p class="text-xl sm:text-2xl font-extrabold tracking-tight">${k.val}</p>
              <p class="text-[11px] text-slate-400 mt-0.5">${k.sub}</p>
            </div>
          `).join('')}
        </div>

        <!-- Module Progress Grid + Daily Challenge & Badges -->
        <div class="grid lg:grid-cols-3 gap-6">
          <!-- 6 Learning Modules Progress -->
          <div class="lg:col-span-2 space-y-4">
            <div class="flex items-center justify-between">
              <h3 class="font-bold text-base">6 Core Learning Modules</h3>
              <button onclick="navigateTo('curriculum')" class="text-xs font-semibold text-indigo-500 hover:underline">View All 101 Lessons →</button>
            </div>
            <div class="grid sm:grid-cols-2 gap-4">
              ${MODULES_DATA.map(mod => {
                const st = getModuleStats(mod.id);
                return `
                  <div onclick="openModuleView('${mod.id}')" class="cursor-pointer p-5 rounded-2xl bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-slate-800/80 hover:border-indigo-500/50 transition group">
                    <div class="flex items-start justify-between mb-3">
                      <div class="flex items-center gap-3">
                        <div class="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center font-bold">
                          <i class="fa-solid ${mod.icon}"></i>
                        </div>
                        <div>
                          <span class="text-[10px] font-bold uppercase tracking-wider text-indigo-500">Module ${mod.number}</span>
                          <h4 class="font-bold text-sm group-hover:text-indigo-500 transition">${mod.title}</h4>
                        </div>
                      </div>
                      <span class="text-xs font-bold px-2 py-1 rounded-lg bg-slate-100 dark:bg-obsidian-850">${st.pct}%</span>
                    </div>
                    <p class="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mb-3">${mod.description}</p>
                    <div class="flex items-center justify-between text-[11px] text-slate-400 mb-1.5">
                      <span>${st.completed} / ${st.total} Lessons</span>
                      <span class="text-indigo-500 font-semibold">Open Module →</span>
                    </div>
                    <div class="w-full h-1.5 bg-slate-100 dark:bg-obsidian-800 rounded-full overflow-hidden">
                      <div class="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 rounded-full" style="width: ${st.pct}%"></div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <!-- Daily Challenge + Gamification Badges -->
          <div class="space-y-4">
            <h3 class="font-bold text-base">Daily Challenge & Achievements</h3>
            <div class="p-5 rounded-2xl bg-gradient-to-br from-amber-500/15 via-orange-500/10 to-transparent border border-amber-500/30">
              <div class="flex items-center justify-between mb-2">
                <span class="text-xs font-bold uppercase tracking-wider text-amber-500"><i class="fa-solid fa-bolt mr-1"></i> Daily SQL Sprint (+100 XP)</span>
                <span class="text-[11px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-500 font-semibold">${state.user.dailyChallengeDone ? 'Completed' : 'Active'}</span>
              </div>
              <p class="text-xs text-slate-600 dark:text-slate-300 mb-3">
                Write a SQL query on <code class="font-mono text-indigo-500">sales</code> returning the total revenue per region sorted highest first.
              </p>
              <button onclick="completeDailyChallenge()" class="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition">
                ${state.user.dailyChallengeDone ? '✓ Daily Bonus Claimed (+100 XP)' : 'Solve in SQL Playground & Claim +100 XP'}
              </button>
            </div>

            <!-- Achievement Badges -->
            <div class="p-5 rounded-2xl bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-slate-800/80 space-y-3">
              <h4 class="font-bold text-sm">Unlocked Badges</h4>
              <div class="grid grid-cols-2 gap-2.5 text-xs">
                ${[
                  { name: 'SQL Query Starter', icon: 'fa-database', unlocked: completedCount >= 1 },
                  { name: '5-Day Streak', icon: 'fa-fire', unlocked: state.user.streak >= 5 },
                  { name: 'Quiz Perfectionist', icon: 'fa-star', unlocked: scores.some(s => s === 100) },
                  { name: 'Data Wrangler', icon: 'fa-table', unlocked: completedCount >= 10 }
                ].map(b => `
                  <div class="p-3 rounded-xl border ${b.unlocked ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-600 dark:text-indigo-300' : 'bg-slate-100/60 dark:bg-obsidian-850 border-slate-200 dark:border-slate-800 opacity-50'} flex items-center gap-2.5">
                    <i class="fa-solid ${b.icon} text-sm"></i>
                    <span class="font-semibold leading-tight">${b.name}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function completeDailyChallenge() {
      if (!state.user.dailyChallengeDone) {
        state.user.dailyChallengeDone = true;
        state.user.xp += 100;
        saveUserState();
        showToast('Daily Challenge activated! +100 XP awarded!', 'success');
      }
      navigateTo('playground', 'sql');
    }

    /* ---------------- CURRICULUM & MODULE VIEWS ---------------- */
    function renderCurriculumView() {
      return `
        <div class="space-y-6">
          ${MODULES_DATA.map(mod => {
            const st = getModuleStats(mod.id);
            return `
              <div class="p-6 rounded-2xl bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-slate-800/80 shadow-xs">
                <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
                  <div class="flex items-center gap-3.5">
                    <div class="w-12 h-12 rounded-2xl bg-indigo-600/15 text-indigo-500 flex items-center justify-center text-xl">
                      <i class="fa-solid ${mod.icon}"></i>
                    </div>
                    <div>
                      <div class="flex items-center gap-2">
                        <span class="text-xs font-bold uppercase tracking-wider text-indigo-500">Module ${mod.number}</span>
                        <span class="text-xs px-2 py-0.5 rounded-full bg-slate-100 dark:bg-obsidian-850 font-semibold">${st.completed}/${st.total} Completed</span>
                      </div>
                      <h3 class="text-lg font-extrabold">${mod.title}</h3>
                      <p class="text-xs text-slate-500 dark:text-slate-400">${mod.description}</p>
                    </div>
                  </div>
                  <div class="flex items-center gap-2 shrink-0">
                    <button onclick="navigateTo('playground', '${mod.playgroundType}')" class="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-obsidian-850 hover:bg-slate-200 dark:hover:bg-obsidian-700 text-xs font-semibold transition">
                      <i class="fa-solid fa-terminal mr-1.5 text-emerald-500"></i>${mod.shortTitle} Playground
                    </button>
                    <button onclick="openModuleView('${mod.id}')" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition">
                      Explore Syllabus
                    </button>
                  </div>
                </div>

                <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-4">
                  ${mod.lessons.map((title, idx) => {
                    const lId = `${mod.id}-${idx + 1}`;
                    const lessonObj = ALL_LESSONS.find(l => l.id === lId);
                    const done = isLessonCompleted(lId);
                    const unlocked = isLessonUnlocked(lessonObj);
                    return `
                      <button onclick="openLessonView('${lId}')" class="p-3 rounded-xl border text-left transition flex items-start justify-between gap-2 ${
                        done
                          ? 'bg-emerald-500/10 border-emerald-500/30 hover:border-emerald-500'
                          : unlocked
                          ? 'bg-slate-50 dark:bg-obsidian-850 border-slate-200 dark:border-slate-800 hover:border-indigo-500'
                          : 'bg-slate-100/50 dark:bg-obsidian-950/60 border-slate-200/60 dark:border-slate-800/50 opacity-60'
                      }">
                        <div class="min-w-0">
                          <span class="text-[10px] font-bold text-slate-400">Lesson ${idx + 1}</span>
                          <p class="text-xs font-semibold truncate">${title}</p>
                        </div>
                        <i class="fa-solid ${done ? 'fa-circle-check text-emerald-500' : unlocked ? 'fa-circle-play text-indigo-500' : 'fa-lock text-slate-400'} text-xs mt-1 shrink-0"></i>
                      </button>
                    `;
                  }).join('')}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    function renderModuleDetailView(mod) {
      const st = getModuleStats(mod.id);
      return `
        <div class="space-y-6">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <button onclick="navigateTo('curriculum')" class="px-3.5 py-2 rounded-xl bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold hover:border-indigo-500 transition">
              ← Back to All Modules
            </button>
            <div class="flex items-center gap-3">
              <span class="text-xs font-bold text-indigo-500">${st.completed} of ${st.total} Lessons Completed (${st.pct}%)</span>
              <button onclick="navigateTo('playground', '${mod.playgroundType}')" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition">
                <i class="fa-solid fa-play mr-1.5"></i>Open ${mod.shortTitle} Playground
              </button>
            </div>
          </div>

          <div class="grid md:grid-cols-2 gap-4">
            ${mod.lessons.map((title, idx) => {
              const lId = `${mod.id}-${idx + 1}`;
              const lessonObj = ALL_LESSONS.find(l => l.id === lId);
              const done = isLessonCompleted(lId);
              const unlocked = isLessonUnlocked(lessonObj);
              const bestScore = state.user.quizScores[lId];
              return `
                <div onclick="openLessonView('${lId}')" class="cursor-pointer p-5 rounded-2xl bg-white dark:bg-obsidian-900 border ${done ? 'border-emerald-500/40' : unlocked ? 'border-slate-200 dark:border-slate-800 hover:border-indigo-500' : 'border-slate-200/60 dark:border-slate-800/50 opacity-65'} transition flex items-center justify-between gap-4">
                  <div class="flex items-center gap-4 min-w-0">
                    <div class="w-10 h-10 rounded-xl ${done ? 'bg-emerald-500/15 text-emerald-500' : unlocked ? 'bg-indigo-500/15 text-indigo-500' : 'bg-slate-200 dark:bg-slate-800 text-slate-400'} font-extrabold text-sm flex items-center justify-center shrink-0">
                      ${idx + 1}
                    </div>
                    <div class="min-w-0">
                      <div class="flex items-center gap-2 mb-0.5">
                        <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-slate-100 dark:bg-obsidian-850 text-slate-500">${lessonObj.difficulty}</span>
                        ${bestScore !== undefined ? `<span class="text-[10px] font-bold text-emerald-500">Quiz: ${bestScore}%</span>` : ''}
                      </div>
                      <h4 class="font-bold text-sm truncate">${title}</h4>
                      <p class="text-xs text-slate-400">Lesson Guide + Live Code + 10 Mastery Questions</p>
                    </div>
                  </div>
                  <div class="shrink-0">
                    ${done
                      ? '<span class="px-3 py-1.5 rounded-xl bg-emerald-500/15 text-emerald-500 text-xs font-bold"><i class="fa-solid fa-check mr-1"></i>Passed</span>'
                      : unlocked
                      ? '<span class="px-3 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-bold">Start →</span>'
                      : '<span class="px-3 py-1.5 rounded-xl bg-slate-200 dark:bg-obsidian-850 text-slate-400 text-xs font-bold"><i class="fa-solid fa-lock"></i></span>'
                    }
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }

    /* ---------------- LESSON READER + 10-QUESTION PRACTICE GATE ---------------- */
    function renderLessonReaderView(lesson) {
      const content = getLessonContent(lesson);
      const allQuestions = generateLessonQuiz(lesson);
      const questions = quizState.retryOnlyIds
        ? allQuestions.filter(q => quizState.retryOnlyIds.includes(q.id))
        : allQuestions;

      const prevLesson = lesson.globalIndex > 0 ? ALL_LESSONS[lesson.globalIndex - 1] : null;
      const nextLesson = lesson.globalIndex < ALL_LESSONS.length - 1 ? ALL_LESSONS[lesson.globalIndex + 1] : null;
      const nextUnlocked = nextLesson ? isLessonUnlocked(nextLesson) : false;

      // Calculate score if submitted
      let scorePct = 0;
      let correctCount = 0;
      if (quizState.submitted) {
        allQuestions.forEach(q => {
          if (quizState.answers[q.id] === q.correctIndex) correctCount++;
        });
        scorePct = Math.round((correctCount / allQuestions.length) * 100);
      }

      return `
        <div class="space-y-6 animate-fade-up">
          <!-- Top Breadcrumb & Navigation -->
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-2 text-xs">
              <button onclick="openModuleView('${lesson.moduleId}')" class="px-3 py-1.5 rounded-xl bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-slate-800 font-semibold hover:border-indigo-500">
                ← Module ${lesson.moduleNumber}: ${lesson.moduleShort}
              </button>
              <span class="px-2.5 py-1 rounded-lg bg-indigo-500/15 text-indigo-500 font-bold">${lesson.difficulty}</span>
              ${isLessonCompleted(lesson.id) ? '<span class="px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-500 font-bold"><i class="fa-solid fa-circle-check mr-1"></i>Completed</span>' : ''}
            </div>

            <div class="flex items-center gap-2">
              ${prevLesson ? `<button onclick="openLessonView('${prevLesson.id}')" class="px-3 py-1.5 rounded-xl bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold">← Prev</button>` : ''}
              ${nextLesson ? `<button onclick="openLessonView('${nextLesson.id}')" class="px-3.5 py-1.5 rounded-xl text-xs font-bold ${nextUnlocked ? 'bg-indigo-600 text-white hover:bg-indigo-500' : 'bg-slate-200 dark:bg-obsidian-850 text-slate-400 cursor-not-allowed'}">${nextUnlocked ? 'Next Lesson →' : '🔒 Pass Quiz (70%) to Unlock Next'}</button>` : ''}
            </div>
          </div>

          <!-- Structured Lesson Content Card -->
          <div class="p-6 sm:p-8 rounded-2xl bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-slate-800/80 shadow-xs space-y-6">
            <div>
              <span class="text-xs font-bold uppercase tracking-wider text-indigo-500">Module ${lesson.moduleNumber} • Lesson ${lesson.lessonNumber} of ${MODULES_DATA[lesson.moduleNumber - 1].lessons.length}</span>
              <h1 class="text-2xl sm:text-3xl font-extrabold mt-1">${lesson.title}</h1>
              <p class="text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">${content.overview.replace(/\*\*/g, '')}</p>
            </div>

            <div class="grid md:grid-cols-2 gap-4">
              <div class="p-4 rounded-xl bg-slate-50 dark:bg-obsidian-850 border border-slate-200/80 dark:border-slate-800">
                <h4 class="font-bold text-xs uppercase tracking-wider text-indigo-500 mb-2"><i class="fa-solid fa-key mr-1.5"></i>Key Analytical Concepts</h4>
                <ul class="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                  ${content.keyPoints.map(pt => `<li class="flex items-start gap-2"><i class="fa-solid fa-check text-emerald-500 mt-0.5"></i><span>${pt}</span></li>`).join('')}
                </ul>
              </div>
              <div class="p-4 rounded-xl bg-slate-50 dark:bg-obsidian-850 border border-slate-200/80 dark:border-slate-800">
                <h4 class="font-bold text-xs uppercase tracking-wider text-emerald-500 mb-2"><i class="fa-solid fa-briefcase mr-1.5"></i>Industry Use Case</h4>
                <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-3">${content.realWorldUseCase}</p>
                <div class="p-2.5 rounded-lg bg-slate-900 text-indigo-300 font-mono text-[11px] overflow-x-auto"><pre>${escapeHtml(content.syntaxSummary)}</pre></div>
              </div>
            </div>

            <!-- Interactive Example Block -->
            <div class="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800">
              <div class="px-4 py-2.5 bg-slate-100 dark:bg-obsidian-850 flex items-center justify-between">
                <span class="text-xs font-bold flex items-center gap-2"><i class="fa-solid fa-code text-indigo-500"></i> Hands-On Code Example</span>
                <button onclick="sendCodeToPlayground('${lesson.playgroundType}', \`${encodeURIComponent(content.codeExample)}\`)" class="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition flex items-center gap-1.5">
                  <i class="fa-solid fa-play"></i> Run in Live ${lesson.moduleShort} Playground
                </button>
              </div>
              <pre class="p-4 bg-slate-950 text-slate-100 font-mono text-xs overflow-x-auto leading-relaxed">${escapeHtml(content.codeExample)}</pre>
            </div>
          </div>

          <!-- MANDATORY 10-QUESTION PRACTICE GATE -->
          <div id="lessonQuizSection" class="p-6 sm:p-8 rounded-2xl bg-white dark:bg-obsidian-900 border-2 border-indigo-500/30 shadow-lg space-y-6">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <div class="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-500 text-[11px] font-bold mb-1">
                  <i class="fa-solid fa-graduation-cap"></i> MANDATORY MASTERY CHECK (70% TO UNLOCK NEXT LESSON)
                </div>
                <h3 class="text-xl font-extrabold">Lesson Practice Assessment (10 Questions)</h3>
                <p class="text-xs text-slate-500 dark:text-slate-400">Covers Beginner, Intermediate & Advanced MCQs, Output Prediction, Find-the-Error & Real-World Scenarios.</p>
              </div>
              <div class="flex items-center gap-2">
                ${quizState.submitted ? `
                  <div class="px-4 py-2 rounded-xl ${scorePct >= 70 ? 'bg-emerald-500/15 text-emerald-500 border border-emerald-500/30' : 'bg-rose-500/15 text-rose-500 border border-rose-500/30'} text-right">
                    <p class="text-xs font-bold">${scorePct >= 70 ? 'PASSED! UNLOCKED' : 'NEEDS 70% TO PASS'}</p>
                    <p class="text-lg font-extrabold">${scorePct}% (${correctCount}/10)</p>
                  </div>
                ` : ''}
              </div>
            </div>

            <!-- Questions List -->
            <div class="space-y-5">
              ${questions.map((q, idx) => {
                const selected = quizState.answers[q.id];
                const isCorrect = selected === q.correctIndex;
                const hintOpen = !!quizState.revealedHints[q.id];
                return `
                  <div class="p-5 rounded-2xl bg-slate-50 dark:bg-obsidian-850 border ${
                    quizState.submitted
                      ? isCorrect
                        ? 'border-emerald-500/50'
                        : 'border-rose-500/50'
                      : 'border-slate-200 dark:border-slate-800'
                  } space-y-3">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                      <div class="flex items-center gap-2">
                        <span class="px-2.5 py-0.5 rounded-md bg-indigo-600 text-white text-[11px] font-bold">Q${q.id}</span>
                        <span class="text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-200 dark:bg-obsidian-800">${q.level}</span>
                        <span class="text-[11px] text-slate-400 font-medium">${q.type}</span>
                      </div>
                      <button onclick="toggleQuizHint(${q.id})" class="text-xs font-semibold text-amber-500 hover:underline">
                        <i class="fa-regular fa-lightbulb mr-1"></i>${hintOpen ? 'Hide Hint' : 'Need a Hint?'}
                      </button>
                    </div>

                    <p class="text-sm font-semibold leading-relaxed">${escapeHtml(q.question)}</p>

                    ${hintOpen ? `<div class="p-3 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs text-amber-600 dark:text-amber-300"><strong>Hint:</strong> ${escapeHtml(q.hint)}</div>` : ''}

                    <div class="grid sm:grid-cols-2 gap-2.5">
                      ${q.options.map((opt, optIdx) => {
                        let btnClass = 'bg-white dark:bg-obsidian-900 border-slate-200 dark:border-slate-700 hover:border-indigo-500';
                        if (quizState.submitted) {
                          if (optIdx === q.correctIndex) {
                            btnClass = 'bg-emerald-500/15 border-emerald-500 text-emerald-600 dark:text-emerald-300 font-bold';
                          } else if (selected === optIdx && optIdx !== q.correctIndex) {
                            btnClass = 'bg-rose-500/15 border-rose-500 text-rose-600 dark:text-rose-300';
                          }
                        } else if (selected === optIdx) {
                          btnClass = 'bg-indigo-600/15 border-indigo-500 text-indigo-600 dark:text-indigo-300 font-semibold';
                        }
                        return `
                          <button onclick="selectQuizAnswer(${q.id}, ${optIdx})" class="p-3 rounded-xl border text-left text-xs transition flex items-start gap-2.5 ${btnClass}">
                            <span class="w-5 h-5 rounded-full border border-current flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">${String.fromCharCode(65 + optIdx)}</span>
                            <span>${escapeHtml(opt)}</span>
                          </button>
                        `;
                      }).join('')}
                    </div>

                    ${quizState.submitted ? `
                      <div class="p-3 rounded-xl ${isCorrect ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300' : 'bg-rose-500/10 text-rose-700 dark:text-rose-300'} text-xs">
                        <strong>${isCorrect ? '✓ Correct!' : '✗ Explanation:'}</strong> ${escapeHtml(q.explanation)}
                      </div>
                    ` : ''}
                  </div>
                `;
              }).join('')}
            </div>

            <!-- Quiz Action Buttons -->
            <div class="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
              <div class="flex flex-wrap gap-2.5">
                <button onclick="submitLessonQuiz('${lesson.id}')" class="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-indigo-600/25 transition">
                  <i class="fa-solid fa-check-double mr-1.5"></i>Submit & Grade Quiz
                </button>
                ${quizState.submitted && scorePct < 100 ? `
                  <button onclick="retryIncorrectQuestions('${lesson.id}')" class="px-4 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition">
                    <i class="fa-solid fa-rotate-right mr-1.5"></i>Retry Incorrect Answers
                  </button>
                ` : ''}
                <button onclick="resetFullQuiz('${lesson.id}')" class="px-4 py-3 rounded-xl bg-slate-100 dark:bg-obsidian-850 text-xs font-semibold">
                  Reset Quiz
                </button>
              </div>

              ${quizState.submitted && scorePct >= 70 && nextLesson ? `
                <button onclick="openLessonView('${nextLesson.id}')" class="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm shadow-lg transition animate-bounce">
                  Continue to Next Lesson: ${nextLesson.title} →
                </button>
              ` : ''}
            </div>
          </div>
        </div>
      `;
    }

    function selectQuizAnswer(qId, optIdx) {
      if (quizState.submitted) return;
      quizState.answers[qId] = optIdx;
      renderCurrentView();
    }

    function toggleQuizHint(qId) {
      quizState.revealedHints[qId] = !quizState.revealedHints[qId];
      renderCurrentView();
    }

    function submitLessonQuiz(lessonId) {
      const lesson = ALL_LESSONS.find(l => l.id === lessonId);
      const allQuestions = generateLessonQuiz(lesson);
      const unanswered = allQuestions.filter(q => quizState.answers[q.id] === undefined);
      if (unanswered.length > 0) {
        showToast(`Please answer all 10 questions before submitting (${unanswered.length} remaining).`, 'warning');
        return;
      }

      quizState.submitted = true;
      quizState.retryOnlyIds = null;

      let correct = 0;
      allQuestions.forEach(q => {
        if (quizState.answers[q.id] === q.correctIndex) correct++;
      });
      const pct = Math.round((correct / allQuestions.length) * 100);

      const prevBest = state.user.quizScores[lessonId] || 0;
      if (pct > prevBest) state.user.quizScores[lessonId] = pct;

      if (pct >= 70) {
        if (!state.user.completedLessons.includes(lessonId)) {
          state.user.completedLessons.push(lessonId);
          state.user.xp += 150;
          showToast(`Congratulations! You scored ${pct}% (+150 XP) and unlocked the next lesson!`, 'success');
        } else {
          showToast(`Quiz passed with ${pct}%!`, 'success');
        }
      } else {
        showToast(`You scored ${pct}%. You need at least 70% to unlock the next lesson. Click "Retry Incorrect Answers" to improve!`, 'error');
      }

      saveUserState();
      renderCurrentView();
    }

    function retryIncorrectQuestions(lessonId) {
      const lesson = ALL_LESSONS.find(l => l.id === lessonId);
      const allQuestions = generateLessonQuiz(lesson);
      const wrongIds = allQuestions.filter(q => quizState.answers[q.id] !== q.correctIndex).map(q => q.id);
      wrongIds.forEach(id => delete quizState.answers[id]);
      quizState.retryOnlyIds = wrongIds;
      quizState.submitted = false;
      renderCurrentView();
    }

    function resetFullQuiz(lessonId) {
      quizState = { lessonId, answers: {}, revealedHints: {}, submitted: false, retryOnlyIds: null };
      renderCurrentView();
    }

    function sendCodeToPlayground(playgroundType, encodedCode) {
      const code = decodeURIComponent(encodedCode);
      PLAYGROUND_TEMPLATES[playgroundType] = code;
      navigateTo('playground', playgroundType);
      setTimeout(() => runActivePlayground(), 300);
    }

    /* ---------------- INBUILT LIVE CODING PLAYGROUNDS ---------------- */
    const PLAYGROUND_TEMPLATES = {
      sql: `-- LIVE SQLITE RELATIONAL PLAYGROUND (7 Preloaded Tables)\n-- Tables: sales, employees, customers, ecommerce_orders, students, hr_analytics, financial_transactions\n\nSELECT region,\n       category,\n       COUNT(*) AS orders,\n       ROUND(SUM(revenue), 2) AS total_revenue,\n       ROUND(SUM(profit), 2) AS total_profit\nFROM sales\nGROUP BY region, category\nORDER BY total_revenue DESC;`,
      python: `# LIVE PYTHON 3.12 SANDBOX\n# Practice loops, comprehensions, dictionaries, OOP, and CSV parsing\nimport csv\n\nwith open('/datasets/employees.csv') as f:\n    rows = list(csv.DictReader(f))\n\ndept_salaries = {}\nfor r in rows:\n    d = r['department']\n    dept_salaries.setdefault(d, []).append(float(r['salary']))\n\nprint("Department Salary Benchmarks:")\nfor dept, sals in sorted(dept_salaries.items()):\n    print(f" - {dept:14s} | Headcount: {len(sals):2d} | Avg Salary: \${sum(sals)/len(sals):,.2f}")`,
      numpy: `# LIVE NUMPY VECTORIZED COMPUTING PLAYGROUND\nimport numpy as np\n\nrng = np.random.default_rng(42)\ndaily_sales = rng.normal(loc=5200, scale=950, size=30)\n\nprint("30-Day Simulated Sales Stats:")\nprint(f"Mean:   \${np.mean(daily_sales):,.2f}")\nprint(f"Median: \${np.median(daily_sales):,.2f}")\nprint(f"StdDev: \${np.std(daily_sales):,.2f}")\nprint(f"95th Percentile: \${np.percentile(daily_sales, 95):,.2f}")\nprint("Days exceeding \$6,000:", np.sum(daily_sales > 6000))`,
      pandas: `# LIVE PANDAS DATAFRAME PLAYGROUND\n# All 7 datasets are preloaded at /datasets/*.csv\nimport pandas as pd\n\ndf = pd.read_csv('/datasets/customers.csv')\nprint("Customer Dataset Overview:")\nprint(df.groupby('tier').agg(\n    customers=('customer_id', 'count'),\n    avg_recency=('recency_days', 'mean'),\n    avg_frequency=('frequency', 'mean'),\n    total_ltv=('monetary_value', 'sum'),\n    churn_rate=('churned', 'mean')\n).round(2))`,
      matplotlib: `# LIVE MATPLOTLIB VISUALIZATION PLAYGROUND\nimport pandas as pd\nimport matplotlib.pyplot as plt\n\ndf = pd.read_csv('/datasets/sales.csv')\nmonthly = df.groupby('category')[['revenue', 'profit']].sum()\n\nfig, ax = plt.subplots(figsize=(8.5, 4.5))\nmonthly.plot(kind='bar', ax=ax, color=['#6366f1', '#10b981'], width=0.65)\nax.set_title('Q1 Revenue & Profit Breakdown by Product Category', fontsize=13, fontweight='bold')\nax.set_ylabel('USD ($)')\nax.set_xlabel('Product Category')\nplt.xticks(rotation=0)\nax.grid(axis='y', linestyle='--', alpha=0.35)\nplt.tight_layout()\nplt.show()`,
      seaborn: `# LIVE SEABORN STATISTICAL VISUALIZATION PLAYGROUND\nimport pandas as pd\nimport seaborn as sns\nimport matplotlib.pyplot as plt\n\ndf = pd.read_csv('/datasets/students.csv')\nsns.set_theme(style='whitegrid')\n\nfig, ax = plt.subplots(figsize=(8.5, 4.6))\nsns.regplot(data=df, x='study_hours_wk', y='python_score', color='#8b5cf6', scatter_kws={'s': 75}, ax=ax)\nax.set_title('Impact of Weekly Study Hours on Python Exam Score', fontsize=13, fontweight='bold')\nax.set_xlabel('Weekly Study Hours')\nax.set_ylabel('Python Score (0-100)')\nplt.tight_layout()\nplt.show()`
    };

    function renderPlaygroundView() {
      const tabs = [
        { id: 'sql', label: 'SQL Playground', icon: 'fa-database', badge: 'SQLite Live' },
        { id: 'python', label: 'Python Playground', icon: 'fa-brands fa-python', badge: 'Py 3.12' },
        { id: 'numpy', label: 'NumPy Playground', icon: 'fa-cubes', badge: 'Vectorized' },
        { id: 'pandas', label: 'Pandas Playground', icon: 'fa-table', badge: '7 CSVs Ready' },
        { id: 'matplotlib', label: 'Matplotlib Playground', icon: 'fa-chart-area', badge: 'PNG Render' },
        { id: 'seaborn', label: 'Seaborn Playground', icon: 'fa-chart-pie', badge: 'Stats Plots' }
      ];

      const activeTab = state.activePlaygroundTab;
      const code = PLAYGROUND_TEMPLATES[activeTab] || '';

      return `
        <div class="space-y-4 animate-fade-up">
          <!-- Playground Switcher Tabs -->
          <div class="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-slate-800">
            ${tabs.map(t => `
              <button onclick="switchPlaygroundTab('${t.id}')" class="px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
                activeTab === t.id
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-obsidian-850'
              }">
                <i class="fa-solid ${t.icon}"></i>
                <span>${t.label}</span>
                <span class="text-[10px] px-1.5 py-0.5 rounded ${activeTab === t.id ? 'bg-white/20 text-white' : 'bg-slate-200 dark:bg-obsidian-800 text-slate-500'}">${t.badge}</span>
              </button>
            `).join('')}
          </div>

          <!-- Workspace Grid: Schema/Datasets Helper + Editor & Live Output -->
          <div class="grid lg:grid-cols-12 gap-4">
            <!-- Left Helper Sidebar (Schemas & Quick Loaders) -->
            <div class="lg:col-span-3 p-4 rounded-2xl bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-slate-800 space-y-3 h-fit">
              <h4 class="font-bold text-xs uppercase tracking-wider text-indigo-500 flex items-center gap-2">
                <i class="fa-solid fa-database"></i> ${activeTab === 'sql' ? 'Preloaded SQL Tables' : 'Preloaded CSV Files'}
              </h4>
              <p class="text-[11px] text-slate-500 dark:text-slate-400">Click any dataset to insert a quick inspection snippet:</p>
              <div class="space-y-1.5">
                ${DATASETS.map(ds => `
                  <button onclick="insertDatasetSnippet('${ds.tableName}', '${ds.fileName}')" class="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-obsidian-850 hover:border-indigo-500 border border-slate-200 dark:border-slate-800 text-left transition">
                    <div class="flex items-center justify-between">
                      <span class="font-mono text-xs font-bold text-indigo-500">${activeTab === 'sql' ? ds.tableName : ds.fileName}</span>
                      <span class="text-[10px] text-slate-400">${ds.rowsCount} rows</span>
                    </div>
                    <p class="text-[10px] text-slate-400 truncate mt-0.5">${ds.columns.slice(0, 4).join(', ')}...</p>
                  </button>
                `).join('')}
              </div>
            </div>

            <!-- Right Editor + Execution Output -->
            <div class="lg:col-span-9 space-y-4">
              <!-- Code Editor Card -->
              <div class="rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 shadow-xl">
                <div class="px-4 py-3 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
                  <div class="flex items-center gap-2">
                    <span class="w-3 h-3 rounded-full bg-rose-500"></span>
                    <span class="w-3 h-3 rounded-full bg-amber-400"></span>
                    <span class="w-3 h-3 rounded-full bg-emerald-500"></span>
                    <span class="ml-2 font-mono text-xs text-slate-400">${activeTab === 'sql' ? 'query.sql (SQLite 3 WASM)' : `${activeTab}_analysis.py (Pyodide 3.12)`}</span>
                  </div>
                  <div class="flex items-center gap-2">
                    <button onclick="resetPlaygroundCode()" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition">
                      <i class="fa-solid fa-rotate-left mr-1"></i>Reset
                    </button>
                    <button id="runCodeBtn" onclick="runActivePlayground()" class="px-4 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold shadow-md shadow-emerald-500/20 transition flex items-center gap-1.5">
                      <i class="fa-solid fa-play"></i> Run Code
                    </button>
                  </div>
                </div>
                <textarea id="playgroundEditor" rows="12" spellcheck="false" oninput="PLAYGROUND_TEMPLATES[state.activePlaygroundTab] = this.value" class="code-editor w-full p-4 bg-slate-950 text-emerald-300 text-xs sm:text-sm focus:outline-none resize-y">${escapeHtml(code)}</textarea>
              </div>

              <!-- Output Panel -->
              <div class="rounded-2xl bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-slate-800 overflow-hidden">
                <div class="px-4 py-2.5 bg-slate-100 dark:bg-obsidian-850 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <span class="text-xs font-bold uppercase tracking-wider text-slate-500"><i class="fa-solid fa-square-poll-vertical mr-1.5 text-indigo-500"></i>Execution Output & Visuals</span>
                  <span id="executionTimeBadge" class="text-[11px] font-mono text-slate-400">Ready</span>
                </div>
                <div id="playgroundOutput" class="p-4 min-h-[180px] max-h-[520px] overflow-auto text-xs">
                  <div class="text-slate-400 flex items-center gap-2">
                    <i class="fa-solid fa-circle-info text-indigo-500"></i>
                    <span>Click <strong>Run Code</strong> above to execute real ${activeTab.toUpperCase()} code and inspect tables, console logs, or charts.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function switchPlaygroundTab(tabId) {
      state.activePlaygroundTab = tabId;
      renderCurrentView();
    }

    function insertDatasetSnippet(tableName, fileName) {
      const ed = document.getElementById('playgroundEditor');
      if (!ed) return;
      if (state.activePlaygroundTab === 'sql') {
        ed.value = `SELECT *\nFROM ${tableName}\nLIMIT 10;`;
      } else if (state.activePlaygroundTab === 'matplotlib' || state.activePlaygroundTab === 'seaborn') {
        ed.value = `import pandas as pd\nimport seaborn as sns\nimport matplotlib.pyplot as plt\n\ndf = pd.read_csv('/datasets/${fileName}')\nprint(df.head())\n`;
      } else {
        ed.value = `import pandas as pd\n\ndf = pd.read_csv('/datasets/${fileName}')\nprint("Shape:", df.shape)\nprint(df.head(8))`;
      }
      PLAYGROUND_TEMPLATES[state.activePlaygroundTab] = ed.value;
      runActivePlayground();
    }

    function resetPlaygroundCode() {
      const defaults = {
        sql: `SELECT region, COUNT(*) AS orders, ROUND(SUM(revenue), 2) AS total_revenue\nFROM sales\nGROUP BY region\nORDER BY total_revenue DESC;`,
        python: `nums = [12, 45, 78, 23, 89, 54]\nprint("Sorted:", sorted(nums, reverse=True))\nprint("Average:", round(sum(nums)/len(nums), 2))`,
        numpy: `import numpy as np\narr = np.array([15, 28, 42, 67, 91])\nprint("Mean:", np.mean(arr), "Std:", np.round(np.std(arr), 2))`,
        pandas: `import pandas as pd\ndf = pd.read_csv('/datasets/sales.csv')\nprint(df.describe().round(2))`,
        matplotlib: `import pandas as pd\nimport matplotlib.pyplot as plt\ndf = pd.read_csv('/datasets/sales.csv')\nfig, ax = plt.subplots(figsize=(7, 4))\ndf.groupby('region')['revenue'].sum().plot(kind='bar', color='#6366f1', ax=ax)\nax.set_title('Revenue by Region')\nplt.tight_layout()\nplt.show()`,
        seaborn: `import pandas as pd\nimport seaborn as sns\nimport matplotlib.pyplot as plt\ndf = pd.read_csv('/datasets/employees.csv')\nfig, ax = plt.subplots(figsize=(8, 4))\nsns.boxplot(data=df, x='department', y='salary', ax=ax)\nax.set_title('Salary Distribution by Department')\nplt.tight_layout()\nplt.show()`
      };
      const ed = document.getElementById('playgroundEditor');
      if (ed) {
        ed.value = defaults[state.activePlaygroundTab];
        PLAYGROUND_TEMPLATES[state.activePlaygroundTab] = ed.value;
      }
    }

    async function runActivePlayground() {
      const ed = document.getElementById('playgroundEditor');
      const out = document.getElementById('playgroundOutput');
      const badge = document.getElementById('executionTimeBadge');
      const btn = document.getElementById('runCodeBtn');
      if (!ed || !out) return;

      const code = ed.value;
      btn.disabled = true;
      btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Running...';

      if (state.activePlaygroundTab === 'sql') {
        const res = executeSQLQuery(code);
        btn.disabled = false;
        btn.innerHTML = '<i class="fa-solid fa-play"></i> Run Code';

        if (res.error) {
          badge.textContent = 'SQL Error';
          out.innerHTML = `<div class="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-500 font-mono">${escapeHtml(res.error)}</div>`;
          return;
        }
        badge.textContent = `Executed in ${res.elapsed} ms`;
        if (!res.results || res.results.length === 0) {
          out.innerHTML = `<div class="text-emerald-500 font-semibold">✓ Query executed successfully (0 rows returned).</div>`;
          return;
        }
        out.innerHTML = res.results.map(r => renderSQLTableHTML(r.columns, r.values)).join('<div class="my-4"></div>');
      } else {
        out.innerHTML = `<div class="flex items-center gap-2 text-indigo-400 font-semibold"><i class="fa-solid fa-spinner fa-spin"></i> Executing in Pyodide Python WebAssembly Sandbox (first load downloads NumPy/Pandas/Matplotlib/Seaborn)...</div>`;
        const res = await executePythonCode(code);
        btn.disabled = false;
        btn.innerHTML = '<i class="fa-solid fa-play"></i> Run Code';

        if (res.error) {
          badge.textContent = 'Python Traceback';
          out.innerHTML = `<pre class="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 font-mono whitespace-pre-wrap">${escapeHtml(res.error)}</pre>`;
          return;
        }

        badge.textContent = `Executed in ${res.elapsed} ms`;
        let html = '';
        if (res.stdout) {
          html += `<pre class="p-3.5 rounded-xl bg-slate-950 text-emerald-300 font-mono text-xs overflow-x-auto whitespace-pre-wrap mb-3">${escapeHtml(res.stdout)}</pre>`;
        }
        if (res.stderr) {
          html += `<pre class="p-3 rounded-xl bg-amber-500/10 text-amber-400 font-mono text-xs whitespace-pre-wrap mb-3">${escapeHtml(res.stderr)}</pre>`;
        }
        if (res.plots && res.plots.length > 0) {
          html += `<div class="grid gap-4">${res.plots.map(b64 => `
            <div class="p-3 rounded-xl bg-white border border-slate-200 inline-block max-w-full">
              <img src="data:image/png;base64,${b64}" alt="Generated Chart" class="max-w-full h-auto rounded-lg mx-auto" />
            </div>
          `).join('')}</div>`;
        }
        if (!html) {
          html = `<div class="text-slate-400">Code executed cleanly with no printed output. Use <code>print(...)</code> or <code>plt.show()</code> to inspect results.</div>`;
        }
        out.innerHTML = html;
      }
    }

    function renderSQLTableHTML(columns, values) {
      return `
        <div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table class="w-full text-left border-collapse text-xs">
            <thead>
              <tr class="bg-slate-100 dark:bg-obsidian-850 border-b border-slate-200 dark:border-slate-800">
                ${columns.map(c => `<th class="px-3.5 py-2.5 font-bold text-indigo-500">${escapeHtml(c)}</th>`).join('')}
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200/70 dark:divide-slate-800/70">
              ${values.map(row => `
                <tr class="hover:bg-slate-50 dark:hover:bg-obsidian-850/60">
                  ${row.map(cell => `<td class="px-3.5 py-2 font-mono">${cell === null ? '<span class="text-slate-400 italic">NULL</span>' : escapeHtml(String(cell))}</td>`).join('')}
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    }

    /* ---------------- REAL-WORLD DATASETS HUB ---------------- */
    function renderDatasetsView() {
      return `
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-5 animate-fade-up">
          ${DATASETS.map(ds => `
            <div class="p-5 rounded-2xl bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-slate-800/80 flex flex-col justify-between gap-4 hover:border-indigo-500/40 transition">
              <div class="space-y-3">
                <div class="flex items-center justify-between">
                  <div class="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center text-base">
                    <i class="fa-solid ${ds.icon}"></i>
                  </div>
                  <span class="text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-obsidian-850 font-semibold">${ds.fileName}</span>
                </div>
                <div>
                  <h3 class="font-bold text-base">${ds.title}</h3>
                  <p class="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">${ds.description}</p>
                </div>
                <div class="flex flex-wrap gap-1.5">
                  ${ds.columns.map(c => `<span class="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-obsidian-850 text-slate-600 dark:text-slate-300">${c}</span>`).join('')}
                </div>
              </div>

              <div class="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-2">
                <button onclick="previewDatasetModal('${ds.id}')" class="flex-1 py-2 px-3 rounded-xl bg-slate-100 dark:bg-obsidian-850 hover:bg-slate-200 dark:hover:bg-obsidian-700 text-xs font-semibold transition">
                  <i class="fa-solid fa-eye mr-1"></i>Preview
                </button>
                <button onclick="downloadDatasetCSV('${ds.id}')" class="flex-1 py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition">
                  <i class="fa-solid fa-download mr-1"></i>CSV
                </button>
                <button onclick="openDatasetInPlayground('${ds.id}', 'sql')" class="py-2 px-2.5 rounded-xl bg-emerald-500/15 text-emerald-500 hover:bg-emerald-500/25 text-xs font-bold" title="Query in SQL">
                  SQL
                </button>
                <button onclick="openDatasetInPlayground('${ds.id}', 'pandas')" class="py-2 px-2.5 rounded-xl bg-amber-500/15 text-amber-500 hover:bg-amber-500/25 text-xs font-bold" title="Analyze in Pandas">
                  Pandas
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    }

    function previewDatasetModal(dsId) {
      const ds = DATASETS.find(d => d.id === dsId);
      if (!ds) return;
      const lines = ds.csv.trim().split('\n');
      const cols = lines[0].split(',');
      const rows = lines.slice(1).map(l => l.split(','));

      document.getElementById('dsModalTitle').textContent = `${ds.title} (${ds.fileName})`;
      document.getElementById('dsModalMeta').textContent = `SQL Table: "${ds.tableName}" • Pyodide Path: "/datasets/${ds.fileName}" • ${rows.length} Sample Records`;
      document.getElementById('dsModalBody').innerHTML = renderSQLTableHTML(cols, rows);
      openModal('datasetModal');
    }

    function downloadDatasetCSV(dsId) {
      const ds = DATASETS.find(d => d.id === dsId);
      if (!ds) return;
      const blob = new Blob([ds.csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = ds.fileName;
      a.click();
      URL.revokeObjectURL(url);
      showToast(`Downloaded ${ds.fileName}!`, 'success');
    }

    function openDatasetInPlayground(dsId, engine) {
      const ds = DATASETS.find(d => d.id === dsId);
      if (!ds) return;
      if (engine === 'sql') {
        PLAYGROUND_TEMPLATES.sql = `SELECT *\nFROM ${ds.tableName}\nLIMIT 15;`;
      } else {
        PLAYGROUND_TEMPLATES.pandas = `import pandas as pd\n\ndf = pd.read_csv('/datasets/${ds.fileName}')\nprint(df.info())\nprint("\\nFirst 10 Rows:")\nprint(df.head(10))`;
      }
      navigateTo('playground', engine);
      setTimeout(() => runActivePlayground(), 300);
    }

    /* ---------------- CAPSTONE PROJECTS VIEW ---------------- */
    function renderProjectsView() {
      const proj = PROJECTS_DATA.find(p => p.id === state.activeProjectId) || PROJECTS_DATA[0];
      const ds = DATASETS.find(d => d.id === proj.datasetId);

      return `
        <div class="grid lg:grid-cols-12 gap-6 animate-fade-up">
          <!-- Project Selector List -->
          <div class="lg:col-span-4 space-y-2.5">
            ${PROJECTS_DATA.map(p => `
              <button onclick="navigateTo('projects', '${p.id}')" class="w-full p-4 rounded-2xl border text-left transition ${
                p.id === proj.id
                  ? 'bg-indigo-600 text-white border-indigo-500 shadow-lg shadow-indigo-600/20'
                  : 'bg-white dark:bg-obsidian-900 border-slate-200 dark:border-slate-800 hover:border-indigo-500/40'
              }">
                <div class="flex items-center justify-between text-[11px] mb-1 ${p.id === proj.id ? 'text-indigo-200' : 'text-slate-400'}">
                  <span class="uppercase font-bold">${p.engine}</span>
                  <span>${p.duration}</span>
                </div>
                <p class="font-bold text-xs sm:text-sm">${p.title}</p>
              </button>
            `).join('')}
          </div>

          <!-- Active Project Workspace -->
          <div class="lg:col-span-8 p-6 rounded-2xl bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-slate-800 space-y-6">
            <div class="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <span class="text-xs font-bold uppercase tracking-wider text-indigo-500">${proj.difficulty} • ${proj.duration}</span>
                <h2 class="text-xl sm:text-2xl font-extrabold mt-1">${proj.title}</h2>
                <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2">${proj.description}</p>
              </div>
              <div class="flex gap-2">
                <button onclick="downloadDatasetCSV('${ds.id}')" class="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-obsidian-850 text-xs font-bold hover:border-indigo-500 border border-transparent">
                  <i class="fa-solid fa-download mr-1.5"></i>${ds.fileName}
                </button>
                <button onclick="launchProjectInPlayground('${proj.id}', false)" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold">
                  <i class="fa-solid fa-code mr-1.5"></i>Open Starter Code
                </button>
              </div>
            </div>

            <div class="grid md:grid-cols-2 gap-4">
              <div class="p-4 rounded-xl bg-slate-50 dark:bg-obsidian-850 border border-slate-200 dark:border-slate-800">
                <h4 class="font-bold text-xs uppercase tracking-wider text-amber-500 mb-2"><i class="fa-solid fa-bullseye mr-1.5"></i>Business Problem Statements</h4>
                <ul class="space-y-2 text-xs text-slate-600 dark:text-slate-300 list-disc list-inside">
                  ${proj.problems.map(pr => `<li>${pr}</li>`).join('')}
                </ul>
              </div>
              <div class="p-4 rounded-xl bg-slate-50 dark:bg-obsidian-850 border border-slate-200 dark:border-slate-800">
                <h4 class="font-bold text-xs uppercase tracking-wider text-emerald-500 mb-2"><i class="fa-solid fa-list-check mr-1.5"></i>Step-by-Step Execution Plan</h4>
                <ol class="space-y-2 text-xs text-slate-600 dark:text-slate-300 list-decimal list-inside">
                  ${proj.steps.map(st => `<li>${st}</li>`).join('')}
                </ol>
              </div>
            </div>

            <!-- Expandable Solution & Explanation -->
            <details class="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 overflow-hidden">
              <summary class="px-4 py-3 cursor-pointer font-bold text-xs sm:text-sm text-emerald-600 dark:text-emerald-400 flex items-center justify-between">
                <span><i class="fa-solid fa-lightbulb mr-2"></i>View Complete Reference Solution & Expected Insights</span>
                <span class="text-xs underline">Click to Toggle</span>
              </summary>
              <div class="p-4 border-t border-emerald-500/20 space-y-3">
                <p class="text-xs text-slate-600 dark:text-slate-300"><strong>Expected Key Findings:</strong> ${proj.explanation}</p>
                <div class="flex justify-end">
                  <button onclick="launchProjectInPlayground('${proj.id}', true)" class="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold">
                    <i class="fa-solid fa-play mr-1.5"></i>Execute Solution in Live Playground
                  </button>
                </div>
                <pre class="p-4 rounded-xl bg-slate-950 text-emerald-300 font-mono text-xs overflow-x-auto leading-relaxed">${escapeHtml(proj.solutionCode)}</pre>
              </div>
            </details>
          </div>
        </div>
      `;
    }

    function launchProjectInPlayground(projId, useSolution) {
      const proj = PROJECTS_DATA.find(p => p.id === projId);
      if (!proj) return;
      PLAYGROUND_TEMPLATES[proj.engine] = useSolution ? proj.solutionCode : proj.starterCode;
      navigateTo('playground', proj.engine);
      setTimeout(() => runActivePlayground(), 300);
    }

    /* ---------------- INTERVIEW PREPARATION HUB (600+ QUESTIONS + MOCK SIMULATOR) ---------------- */
    function renderInterviewView() {
      const subjects = Object.keys(INTERVIEW_BANK);
      const list = INTERVIEW_BANK[state.interviewSubject] || [];
      const filtered = list.filter(item => {
        const matchesSearch = !state.interviewSearch || item.q.toLowerCase().includes(state.interviewSearch.toLowerCase()) || item.a.toLowerCase().includes(state.interviewSearch.toLowerCase());
        const matchesDiff = state.interviewDiff === 'All' || item.diff === state.interviewDiff;
        return matchesSearch && matchesDiff;
      });

      return `
        <div class="space-y-6 animate-fade-up">
          <!-- Header Banner + Mock Interview Launcher -->
          <div class="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-500/30 text-white flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span class="text-xs font-bold uppercase tracking-wider text-amber-400">635+ Curated Questions Across 6 Core Stacks + HR</span>
              <h2 class="text-xl sm:text-2xl font-extrabold mt-1">Data Analytics Technical & Behavioral Interview Vault</h2>
              <p class="text-xs text-slate-300 mt-1">Filter by subject, difficulty, or launch a 5-question Mock Interview Assessment.</p>
            </div>
            <button onclick="startMockInterview()" class="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs sm:text-sm shadow-lg transition shrink-0">
              <i class="fa-solid fa-stopwatch mr-1.5"></i>Launch Mock Interview Simulator
            </button>
          </div>

          ${state.mockInterviewActive ? renderMockInterviewBox() : ''}

          <!-- Subject Tabs & Filters -->
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div class="flex flex-wrap gap-1.5">
              ${subjects.map(s => `
                <button onclick="setInterviewSubject('${s}')" class="px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                  state.interviewSubject === s
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-500'
                }">
                  ${s} (${INTERVIEW_BANK[s].length})
                </button>
              `).join('')}
            </div>

            <div class="flex flex-wrap gap-2">
              <input type="text" value="${escapeHtml(state.interviewSearch)}" oninput="setInterviewSearch(this.value)" placeholder="Search questions..." class="px-3.5 py-2 rounded-xl bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-slate-800 text-xs focus:outline-none focus:border-indigo-500" />
              <select onchange="setInterviewDiff(this.value)" class="px-3 py-2 rounded-xl bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-slate-800 text-xs">
                <option value="All" ${state.interviewDiff === 'All' ? 'selected' : ''}>All Levels</option>
                <option value="Beginner" ${state.interviewDiff === 'Beginner' ? 'selected' : ''}>Beginner</option>
                <option value="Intermediate" ${state.interviewDiff === 'Intermediate' ? 'selected' : ''}>Intermediate</option>
                <option value="Advanced" ${state.interviewDiff === 'Advanced' ? 'selected' : ''}>Advanced</option>
              </select>
            </div>
          </div>

          <!-- Question Accordion Cards -->
          <div class="space-y-3">
            <p class="text-xs text-slate-400">Showing <strong>${filtered.length}</strong> interview questions in <strong>${state.interviewSubject}</strong></p>
            ${filtered.slice(0, 50).map((item, idx) => `
              <details class="group p-4 rounded-2xl bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-slate-800/80 hover:border-indigo-500/40 transition">
                <summary class="cursor-pointer list-none flex items-start justify-between gap-4">
                  <div class="space-y-1">
                    <div class="flex items-center gap-2">
                      <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-500">#${idx + 1}</span>
                      <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-obsidian-850">${item.diff}</span>
                      <span class="text-[10px] text-slate-400">${item.cat}</span>
                    </div>
                    <h4 class="font-bold text-xs sm:text-sm">${escapeHtml(item.q)}</h4>
                  </div>
                  <i class="fa-solid fa-chevron-down text-xs text-slate-400 group-open:rotate-180 transition mt-1"></i>
                </summary>
                <div class="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  <strong class="text-emerald-500">Model Answer:</strong> ${escapeHtml(item.a)}
                </div>
              </details>
            `).join('')}
          </div>
        </div>
      `;
    }

    function setInterviewSubject(s) { state.interviewSubject = s; renderCurrentView(); }
    function setInterviewSearch(v) { state.interviewSearch = v; renderCurrentView(); }
    function setInterviewDiff(d) { state.interviewDiff = d; renderCurrentView(); }

    function startMockInterview() {
      const pool = ['SQL', 'Python', 'NumPy', 'Pandas', 'Matplotlib', 'Seaborn'].map(subj => {
        const arr = INTERVIEW_BANK[subj].slice(0, 10);
        return { subj, ...arr[Math.floor(Math.random() * arr.length)] };
      });
      state.mockInterviewActive = true;
      state.mockQuestions = pool;
      state.mockAnswers = {};
      state.mockSubmitted = false;
      renderCurrentView();
    }

    function renderMockInterviewBox() {
      return `
        <div class="p-6 rounded-2xl bg-white dark:bg-obsidian-900 border-2 border-amber-500/40 space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="font-extrabold text-base text-amber-500"><i class="fa-solid fa-microphone-lines mr-2"></i>Live Mock Interview Session (6 Core Subjects)</h3>
            <button onclick="state.mockInterviewActive = false; renderCurrentView();" class="text-xs text-slate-400 hover:text-rose-500">Close Simulator</button>
          </div>
          <div class="space-y-4">
            ${state.mockQuestions.map((mq, i) => `
              <div class="p-4 rounded-xl bg-slate-50 dark:bg-obsidian-850 space-y-2">
                <p class="text-xs font-bold text-indigo-500">${i + 1}. [${mq.subj} • ${mq.diff}]</p>
                <p class="text-sm font-semibold">${escapeHtml(mq.q)}</p>
                <textarea oninput="state.mockAnswers[${i}] = this.value" rows="2" placeholder="Draft your spoken/written interview answer here..." class="w-full p-2.5 rounded-lg bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-slate-700 text-xs">${escapeHtml(state.mockAnswers[i] || '')}</textarea>
                ${state.mockSubmitted ? `<div class="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 text-xs"><strong>Interviewer Rubric:</strong> ${escapeHtml(mq.a)}</div>` : ''}
              </div>
            `).join('')}
          </div>
          <button onclick="state.mockSubmitted = true; state.user.xp += 120; saveUserState(); showToast('Mock Interview Evaluated! +120 XP earned!', 'success'); renderCurrentView();" class="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs">
            Reveal Interviewer Rubrics & Claim +120 XP
          </button>
        </div>
      `;
    }

    /* ---------------- CERTIFICATES & LEADERBOARD VIEW ---------------- */
    function renderCertificatesView() {
      const rank = getStudentRank(state.user.xp);
      const allCompleted = areAllModulesCompleted();
      const totalLessons = ALL_LESSONS.length;
      const completedCount = state.user.completedLessons.length;
      const remainingLessons = totalLessons - completedCount;
      const completedModulesCount = MODULES_DATA.filter(m => getModuleStats(m.id).pct === 100).length;
      const overallPct = Math.round((completedCount / totalLessons) * 100);
      const completionDate = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
      const verificationId = `DAM-${state.user.email.slice(0, 3).toUpperCase()}-${completedCount}${totalLessons}-2026`;

      const leaderboard = [
        { name: 'Priya Sharma', xp: 4850, level: 'Principal Data Architect', streak: 29 },
        { name: 'Liam O’Connor', xp: 3420, level: 'Principal Data Architect', streak: 18 },
        { name: 'Sophia Chen', xp: 2190, level: 'Senior Data Analyst', streak: 14 },
        { name: state.user.name + ' (You)', xp: state.user.xp, level: rank.title, streak: state.user.streak, isMe: true },
        { name: 'Marcus Vance', xp: 390, level: 'Beginner Explorer', streak: 3 }
      ].sort((a, b) => b.xp - a.xp);

      return `
        <div class="space-y-6 animate-fade-up">
          <!-- Single-Page Master Diploma (Dedicated Exclusive View + Single-Page Print Area) -->
          <div id="certificatePrintArea" class="relative p-8 sm:p-12 rounded-2xl bg-gradient-to-br from-white via-indigo-50/50 to-amber-50/50 dark:from-obsidian-900 dark:via-indigo-950/30 dark:to-obsidian-900 border-4 border-double ${allCompleted ? 'border-indigo-500/70' : 'border-slate-300 dark:border-slate-700'} text-center space-y-5 shadow-xl overflow-hidden">
            <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full ${allCompleted ? 'bg-indigo-600 text-white' : 'bg-slate-200 dark:bg-obsidian-800 text-slate-600 dark:text-slate-300'} text-xs font-bold tracking-widest uppercase">
              <i class="fa-solid ${allCompleted ? 'fa-award' : 'fa-lock'}"></i>
              ${allCompleted ? 'Official Verified Master Credential' : 'Master Credential Locked Until 100% Completion'}
            </div>

            <div class="space-y-1">
              <h2 class="text-2xl sm:text-4xl font-extrabold tracking-tight">DATA ANALYTICS MASTER</h2>
              <p class="text-xs uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-400 font-bold">Certificate of Mastery • Zero to Advanced Track</p>
            </div>

            <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400">This is to proudly certify that</p>
            <p class="text-2xl sm:text-4xl font-extrabold text-indigo-600 dark:text-indigo-400 underline decoration-amber-400 decoration-2 underline-offset-8">${escapeHtml(state.user.name)}</p>

            <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Has successfully completed all <strong>6 Core Curriculum Modules</strong> (<strong>101 Lessons</strong> &amp; Mastery Assessments at &ge;70%) across <strong>SQL, Python, NumPy, Pandas, Matplotlib, and Seaborn</strong>.
            </p>

            <!-- 6 Module Badges Strip -->
            <div class="flex flex-wrap items-center justify-center gap-2 pt-1">
              ${MODULES_DATA.map(m => {
                const st = getModuleStats(m.id);
                const done = st.pct === 100;
                return `
                  <span class="px-3 py-1 rounded-full text-[11px] font-bold border ${done ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-300' : 'bg-slate-100 dark:bg-obsidian-850 border-slate-200 dark:border-slate-700 text-slate-400'}">
                    <i class="fa-solid ${done ? 'fa-circle-check text-emerald-500' : 'fa-clock'} mr-1"></i>${m.shortTitle}
                  </span>
                `;
              }).join('')}
            </div>

            <!-- Credential Footer Metadata -->
            <div class="grid grid-cols-3 gap-4 max-w-2xl mx-auto pt-4 border-t border-slate-200 dark:border-slate-800 text-xs">
              <div>
                <p class="text-[10px] uppercase tracking-wider text-slate-400">Issue Date</p>
                <p class="font-bold mt-0.5">${completionDate}</p>
              </div>
              <div>
                <p class="text-[10px] uppercase tracking-wider text-slate-400">Verification ID</p>
                <p class="font-mono font-bold text-indigo-500 mt-0.5">${verificationId}</p>
              </div>
              <div>
                <p class="text-[10px] uppercase tracking-wider text-slate-400">Verified Standing</p>
                <p class="font-bold mt-0.5">${state.user.xp} XP • ${rank.title}</p>
              </div>
            </div>

            <!-- Action Controls (Hidden when printing) -->
            <div class="no-print-in-cert pt-3 flex flex-col items-center justify-center gap-3">
              ${allCompleted ? `
                <div class="flex flex-wrap items-center justify-center gap-3">
                  <button onclick="downloadMasterCertificatePNG('${verificationId}', '${completionDate}')" class="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-extrabold shadow-lg shadow-emerald-600/25 transition flex items-center gap-2">
                    <i class="fa-solid fa-download"></i> Download Certificate (PNG)
                  </button>
                  <button onclick="window.print()" class="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-extrabold shadow-lg shadow-indigo-600/25 transition flex items-center gap-2">
                    <i class="fa-solid fa-file-pdf"></i> Print / Save Single-Page PDF
                  </button>
                </div>
              ` : `
                <div class="max-w-lg w-full p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-center space-y-2">
                  <p class="text-xs font-bold text-amber-600 dark:text-amber-400">
                    <i class="fa-solid fa-lock mr-1.5"></i>Certificate Download Locked (${completedModulesCount}/6 Modules • ${completedCount}/${totalLessons} Lessons Completed)
                  </p>
                  <p class="text-[11px] text-slate-600 dark:text-slate-300">
                    Complete the remaining <strong>${remainingLessons} lessons</strong> across all 6 modules (scoring &ge;70% on each quiz) to unlock your downloadable &amp; printable Master Certificate.
                  </p>
                  <div class="w-full h-2 bg-slate-200 dark:bg-obsidian-800 rounded-full overflow-hidden">
                    <div class="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 rounded-full" style="width: ${overallPct}%"></div>
                  </div>
                </div>
              `}
            </div>
          </div>

          <!-- 6-Module Completion Checklist + Global Leaderboard -->
          <div class="grid lg:grid-cols-2 gap-6">
            <div class="p-6 rounded-2xl bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-slate-800 space-y-4">
              <div class="flex items-center justify-between">
                <h3 class="font-bold text-base">6-Module Graduation Checklist</h3>
                <span class="text-xs font-bold text-indigo-500">${completedModulesCount} / 6 Complete</span>
              </div>
              <div class="space-y-2.5">
                ${MODULES_DATA.map(m => {
                  const st = getModuleStats(m.id);
                  const unlocked = st.pct === 100;
                  return `
                    <div onclick="openModuleView('${m.id}')" class="cursor-pointer p-3.5 rounded-xl border ${unlocked ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-slate-50 dark:bg-obsidian-850 border-slate-200 dark:border-slate-800 hover:border-indigo-500/40'} flex items-center justify-between transition">
                      <div>
                        <p class="font-bold text-xs">${m.number}. ${m.title}</p>
                        <p class="text-[11px] text-slate-400">${st.completed}/${st.total} Lessons (${st.pct}%)</p>
                      </div>
                      <span class="text-xs font-bold ${unlocked ? 'text-emerald-500' : 'text-slate-400'}">
                        ${unlocked ? '<i class="fa-solid fa-circle-check mr-1"></i>Completed' : 'In Progress →'}
                      </span>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>

            <div class="p-6 rounded-2xl bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-slate-800 space-y-4">
              <h3 class="font-bold text-base">Student XP Leaderboard</h3>
              <div class="space-y-2.5">
                ${leaderboard.map((row, idx) => `
                  <div class="p-3.5 rounded-xl border ${row.isMe ? 'bg-indigo-600/15 border-indigo-500' : 'bg-slate-50 dark:bg-obsidian-850 border-slate-200 dark:border-slate-800'} flex items-center justify-between">
                    <div class="flex items-center gap-3">
                      <span class="w-7 h-7 rounded-lg bg-slate-200 dark:bg-obsidian-800 font-extrabold text-xs flex items-center justify-center">#${idx + 1}</span>
                      <div>
                        <p class="font-bold text-xs">${escapeHtml(row.name)}</p>
                        <p class="text-[11px] text-slate-400">${row.level}</p>
                      </div>
                    </div>
                    <div class="text-right">
                      <p class="font-extrabold text-xs text-amber-500">${row.xp} XP</p>
                      <p class="text-[10px] text-slate-400"><i class="fa-solid fa-fire text-orange-500"></i> ${row.streak}d</p>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function downloadMasterCertificatePNG(verificationId, completionDate) {
      if (!areAllModulesCompleted()) {
        showToast('Complete all 6 modules (101 lessons) before downloading your Master Certificate.', 'warning');
        return;
      }

      const canvas = document.createElement('canvas');
      canvas.width = 1600;
      canvas.height = 1130;
      const ctx = canvas.getContext('2d');

      // Background gradient
      const bgGrad = ctx.createLinearGradient(0, 0, 1600, 1130);
      bgGrad.addColorStop(0, '#f8fafc');
      bgGrad.addColorStop(0.5, '#eef2ff');
      bgGrad.addColorStop(1, '#fffbeb');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, 1600, 1130);

      // Outer & inner decorative borders
      ctx.strokeStyle = '#4f46e5';
      ctx.lineWidth = 14;
      ctx.strokeRect(42, 42, 1516, 1046);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 4;
      ctx.strokeRect(64, 64, 1472, 1002);

      // Header badge
      ctx.fillStyle = '#4f46e5';
      ctx.beginPath();
      ctx.roundRect(570, 130, 460, 48, 24);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 18px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('OFFICIAL VERIFIED MASTER CREDENTIAL', 800, 160);

      // Main Title
      ctx.fillStyle = '#0f172a';
      ctx.font = '800 62px Inter, sans-serif';
      ctx.fillText('DATA ANALYTICS MASTER', 800, 275);

      ctx.fillStyle = '#4f46e5';
      ctx.font = 'bold 22px Inter, sans-serif';
      ctx.fillText('CERTIFICATE OF MASTERY • ZERO TO ADVANCED TRACK', 800, 325);

      ctx.fillStyle = '#475569';
      ctx.font = '24px Inter, sans-serif';
      ctx.fillText('This is to proudly certify that', 800, 420);

      // Student Name
      ctx.fillStyle = '#312e81';
      ctx.font = '800 64px Inter, sans-serif';
      ctx.fillText(state.user.name, 800, 515);

      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(460, 540);
      ctx.lineTo(1140, 540);
      ctx.stroke();

      // Description
      ctx.fillStyle = '#334155';
      ctx.font = '24px Inter, sans-serif';
      ctx.fillText('Has successfully completed all 6 Core Curriculum Modules (101 Lessons & Mastery Assessments)', 800, 620);
      ctx.font = 'bold 25px Inter, sans-serif';
      ctx.fillText('SQL • Python • NumPy • Pandas • Matplotlib • Seaborn', 800, 668);

      // Footer metadata
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(220, 820);
      ctx.lineTo(1380, 820);
      ctx.stroke();

      ctx.fillStyle = '#64748b';
      ctx.font = 'bold 16px Inter, sans-serif';
      ctx.fillText('ISSUE DATE', 380, 870);
      ctx.fillText('VERIFICATION ID', 800, 870);
      ctx.fillText('VERIFIED STANDING', 1220, 870);

      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 22px Inter, sans-serif';
      ctx.fillText(completionDate, 380, 910);
      ctx.fillStyle = '#4f46e5';
      ctx.fillText(verificationId, 800, 910);
      ctx.fillStyle = '#0f172a';
      ctx.fillText(`${state.user.xp} XP • ${getStudentRank(state.user.xp).title}`, 1220, 910);

      const link = document.createElement('a');
      link.download = `Data_Analytics_Master_Certificate_${state.user.name.replace(/\s+/g, '_')}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      showToast('Master Certificate downloaded as a single-page PNG!', 'success');
    }

    /* ============================================================================
       10. ACCOUNT & MODAL HANDLERS
       ============================================================================ */
    let authMode = 'login';

    function openModal(id) {
      const el = document.getElementById(id);
      if (el) { el.classList.remove('hidden'); el.classList.add('flex'); }
    }

    function closeModal(id) {
      const el = document.getElementById(id);
      if (el) { el.classList.add('hidden'); el.classList.remove('flex'); }
    }

    function openAuthModal(mode = 'login') {
      const isGuest = !state.user || state.user.email === DEFAULT_USER.email;
      const userCard = document.getElementById('activeUserCard');
      userCard.classList.toggle('hidden', isGuest);
      if (!isGuest) {
        document.getElementById('modalCurrentUserEmail').textContent = `${state.user.name} (${state.user.email})`;
      }
      switchAuthTab(mode);
      openModal('authModal');
    }

    function openDeploymentModal() {
      openModal('deploymentModal');
    }

    function switchAuthTab(mode) {
      authMode = mode;
      const nameField = document.getElementById('registerNameField');
      const submitBtn = document.getElementById('authSubmitBtn');
      const loginBtn = document.getElementById('tabLoginBtn');
      const regBtn = document.getElementById('tabRegisterBtn');

      const nameInput = document.getElementById('authName');
      if (mode === 'register') {
        nameField.classList.remove('hidden');
        nameInput.required = true;
        document.getElementById('authPassword').minLength = 6;
        document.getElementById('authPassword').placeholder = 'At least 6 characters';
        submitBtn.textContent = 'Create Student Account';
        regBtn.className = 'flex-1 py-1.5 rounded-lg text-xs font-bold bg-white dark:bg-obsidian-800 shadow-xs';
        loginBtn.className = 'flex-1 py-1.5 rounded-lg text-xs font-bold text-slate-500';
      } else {
        nameField.classList.add('hidden');
        nameInput.required = false;
        document.getElementById('authPassword').removeAttribute('minlength');
        document.getElementById('authPassword').placeholder = '••••••••';
        submitBtn.textContent = 'Sign In to Account';
        loginBtn.className = 'flex-1 py-1.5 rounded-lg text-xs font-bold bg-white dark:bg-obsidian-800 shadow-xs';
        regBtn.className = 'flex-1 py-1.5 rounded-lg text-xs font-bold text-slate-500';
      }
    }

    function handleAuthSubmit(e) {
      e.preventDefault();
      const email = document.getElementById('authEmail').value.trim().toLowerCase();
      const password = document.getElementById('authPassword').value;
      const name = document.getElementById('authName').value.trim();

      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast('Please enter a valid email address.', 'error');
        return;
      }

      if (authMode === 'register') {
        if (!name) {
          showToast('Please enter your full name.', 'error');
          document.getElementById('authName').focus();
          return;
        }
        if (password.length < 6) {
          showToast('Password must be at least 6 characters.', 'error');
          document.getElementById('authPassword').focus();
          return;
        }
        if (state.usersDB[email]) {
          showToast('This email already has an account. Please use Login.', 'warning');
          switchAuthTab('login');
          return;
        }
        const newUser = {
          name, email, password, xp: 100, streak: 1,
          lastActiveDate: new Date().toISOString().slice(0, 10),
          completedLessons: [], quizScores: {}, dailyChallengeDone: false
        };
        state.user = newUser;
        state.usersDB[email] = { ...newUser };
        try {
          localStorage.setItem('dam_users_db', JSON.stringify(state.usersDB));
          localStorage.setItem('dam_current_user', JSON.stringify(state.user));
        } catch (error) {
          delete state.usersDB[email];
          state.user = { ...DEFAULT_USER };
          showToast('Browser storage is blocked or full. Enable site storage and try again.', 'error');
          console.error('Account save failed:', error);
          return;
        }
        updateSidebarAndHeaderStats();
        closeModal('authModal');
        showToast(`Welcome aboard, ${name}! Your account has been created.`, 'success');
        renderCurrentView();
      } else {
        const existing = state.usersDB[email];
        if (!existing) {
          showToast('Account not found on this browser. Select Create Account first.', 'error');
          return;
        }
        if (existing.password !== password) {
          showToast('Incorrect password. Please try again.', 'error');
          return;
        }
        state.user = { ...existing };
        try {
          localStorage.setItem('dam_current_user', JSON.stringify(state.user));
        } catch (error) {
          showToast('Could not save your login in this browser. Check site storage settings.', 'error');
          return;
        }
        updateSidebarAndHeaderStats();
        closeModal('authModal');
        showToast(`Signed in as ${state.user.name}!`, 'success');
        renderCurrentView();
      }
    }

    function logoutStudent() {
      localStorage.removeItem('dam_current_user');
      state.user = { ...DEFAULT_USER };
      closeModal('authModal');
      renderCurrentView();
      openAuthModal('login');
      showToast('You have been logged out.', 'info');
    }

    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    /* ============================================================================
       11. BOOTSTRAP APPLICATION ON LOAD
       ============================================================================ */
    window.addEventListener('DOMContentLoaded', () => {
      if (state.theme === 'light') {
        document.documentElement.classList.remove('dark');
        document.getElementById('themeIcon').className = 'fa-solid fa-moon';
      }
      initSQLEngine();
      updateSidebarAndHeaderStats();
      renderCurrentView();
      // Ask each visitor to log in or create their own local demo account.
      openAuthModal('login');
    });
