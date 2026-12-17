import { articleSchema } from '@/lib/validation/content';

export type ArticleFigure = { src: string; alt: string; caption: string };
export type Article = { slug: string; title: string; deck: string; category: string; date: string; readTime: string; status: 'Published' | 'Draft'; authors?: string; projectSlugs: string[]; sections: { heading: string; byline?: string; paragraphs: string[]; bullets?: string[]; code?: string; figures?: ArticleFigure[] }[]; references: { label: string; href: string }[] };
export const articles: Article[] = [
  {
    slug: 'feature-engineering-in-machine-learning', title: 'Feature Engineering in Machine Learning',
    deck: 'How simple steps like encoding and scaling help a model learn better, with Python code you can run. A GDG On Campus CUI Attock AI/ML Team article on the Titanic dataset.',
    category: 'Machine Learning', date: '2026-12-17', readTime: '5 min read', status: 'Published',
    authors: 'Abdul Wahid, Husna, Moazzam Ali, and Areej · GDG On Campus CUI Attock, AI/ML Team',
    projectSlugs: [],
    sections: [
      { heading: '1. Introduction: Why Feature Engineering Matters', byline: 'By Husna',
        paragraphs: [
          'A model cannot learn much from raw data. The values are messy. Some columns have words instead of numbers, some have empty cells, and a few values are far bigger than the rest. Feature engineering is how we clean this up and turn the data into something a model can actually use [1].',
          'For this article we all worked on the same dataset: the Titanic data, loaded with Seaborn [6]. It has 891 passengers, and we know who survived. In total, 342 people survived (38.4%) and 549 did not.',
          'The data is a good test for us because it has almost every problem in one place: text columns, missing values, and very high fares. Age is missing for 177 passengers. The deck column is missing for 688 people, so we cannot really use it. Figure 1 shows how the ages are spread out.',
          'We will go one step at a time: encoding, scaling, outliers, new features, and then feature selection. Areej starts with the text columns.'
        ],
        code: 'import seaborn as sns\ndf = sns.load_dataset("titanic")\nprint(df.shape)\n# (891, 15)\nprint(df["survived"].value_counts()) # 0: 549, 1: 342\nprint(df.isna().sum()[df.isna().sum() > 0])',
        figures: [{ src: '/writing/feature-engineering/age-distribution.png', alt: 'Histogram of Titanic passenger ages', caption: 'Figure 1. Age distribution of Titanic passengers. Most passengers were young adults; 177 age values are missing. Image by the authors.' }] },
      { heading: '2. Encoding Categorical Data', byline: 'By Areej',
        paragraphs: [
          'Models need numbers. But columns like sex and embarked have words. Encoding means changing those words into numbers, in a way that does not add a meaning that was never there [2].',
          'The simplest way is label encoding. Each word gets a number. This is fine when there are only two words, because there is no order to get wrong. In our data, female becomes 0 and male becomes 1.',
          'With three or more words, label encoding can mislead the model. Say the ports become C = 0, Q = 1, and S = 2. The model may think S is "twice" Q. That is not true.',
          'One-hot encoding fixes this. It makes one yes-or-no column for each word, so no word looks bigger than another. The one embarked column becomes three columns: embarked_C, embarked_Q, and embarked_S. In our final model we drop one of them and keep it as the base column. This avoids the dummy variable trap.',
          'Now the words are numbers. The next problem is size, and Moazzam Ali explains it.'
        ],
        code: 'from sklearn.preprocessing import LabelEncoder\ndf["sex_encoded"] = LabelEncoder().fit_transform(df["sex"])\nprint(df["sex_encoded"].head(10).tolist())\n# [1, 0, 0, 0, 1, 1, 1, 1, 0, 0]' },
      { heading: '3. Feature Scaling', byline: 'By Moazzam Ali',
        paragraphs: [
          'Age is in years. Fare is in pounds. These are very different sizes. A model that uses distance, like k-nearest neighbours, will care much more about a fare gap of 100 than an age gap of 10 years, just because 100 is the bigger number. Scaling brings the columns to a similar size [2].',
          'StandardScaler takes away the mean and divides by the standard deviation. After this, the mean is 0 and the standard deviation is 1. MinMaxScaler pushes all values into the range 0 to 1. When we remove the rows with missing age, the mean age is 29.70 years. Both methods work well on age.',
          'Fare is where scaling struggles. The highest fare is 512.33, which is far above a normal ticket. After scaling, this value becomes 9.03. In simple words, one passenger paid more than nine standard deviations above the average. Scaling does not fix values like this. In fact, they can spoil the scaling itself. So Abdul Wahid deals with these extreme values next.'
        ],
        code: 'from sklearn.preprocessing import StandardScaler, MinMaxScaler\ndf_clean = df.dropna(subset=["age"])\ndf_clean["age_std"] = StandardScaler().fit_transform(df_clean[["age"]])\ndf_clean["age_mm"] = MinMaxScaler().fit_transform(df_clean[["age"]])\nprint(df_clean["age"].mean()) # 29.70' },
      { heading: '4. Handling Outliers', byline: 'By Abdul Wahid',
        paragraphs: [
          'An outlier is a value that is far from all the others. It is not always a mistake. The fare of 512.33 was real. First-class rooms really did cost that much. The real question is simple: should one or two very high values control every result we calculate [3]? Figure 2 shows this clearly in a box plot of the fares.',
          'We used the interquartile range (IQR) method to find these values. Any value above Q3 + 1.5 x IQR counts as an outlier. For fare, this upper limit is 65.63. A total of 116 passengers (13.02%) paid more than that.',
          'We did not delete those 116 rows. That would remove most first-class passengers and make the data unfair. Instead, we capped the fare at 65.63. This is called winsorizing. The passenger stays in the data, but the very high fare no longer controls the results. Now the data is clean. Next, we make new features from the columns we already have.'
        ],
        code: 'q1, q3 = df["fare"].quantile(0.25), df["fare"].quantile(0.75)\nupper = q3 + 1.5 * (q3 - q1)\nprint(upper)\n# 65.63\nprint((df["fare"] > upper).sum())\n# 116 outliers\ndf["fare_capped"] = df["fare"].clip(upper=upper)',
        figures: [{ src: '/writing/feature-engineering/fare-boxplot.png', alt: 'Box plot of Titanic ticket fares showing outliers', caption: 'Figure 2. Box plot of ticket fare. The long tail of expensive tickets shows clear outliers above the IQR upper bound of 65.63. Image by the authors.' }] },
      { heading: '5. Creating New Features', byline: 'By Husna and Areej',
        paragraphs: [
          'Clean data is good, but it only has what was written down in 1912. Sometimes we need to add an idea ourselves, like "was this person travelling alone?" or "how much did each person pay?" A model cannot always find these ideas on its own [1][5].',
          'The sibsp column counts brothers, sisters, and spouses. The parch column counts parents and children. Neither one tells us the full family size. So we joined them to make FamilySize. From that, we made IsAlone, a simple yes-or-no feature. In total, 537 passengers (60.27%) travelled alone. Only 30.35% of them survived. Passengers travelling with family did much better, at 50.56%. One small feature, and the gap is about 20 points. That surprised us.',
          'We also made FarePerPerson. One ticket often paid for a whole family, so a fare of 100 for five people is not the same as 100 for one person. Next, Moazzam Ali looks at which features are worth keeping.'
        ],
        code: 'df["FamilySize"] = df["sibsp"] + df["parch"] + 1\ndf["IsAlone"] = (df["FamilySize"] == 1).astype(int)\ndf["FarePerPerson"] = df["fare"] / df["FamilySize"]\nprint(df["IsAlone"].sum()) # 537' },
      { heading: '6. Feature Selection', byline: 'By Moazzam Ali',
        paragraphs: [
          'After all this work, we have 13 features. Some are useful. Some are just noise. Feature selection means keeping the useful ones and dropping the rest. The model trains faster, it is less likely to overfit, and it is easier to explain [2].',
          'We checked the features in two ways. First, we looked at how strongly each feature is linked to survival. Sex, ticket class, and fare came out on top, which fits what we know from history. Second, we trained a Random Forest and asked which features it used the most. Figure 3 shows the full correlation heatmap, and Figure 4 shows the feature importances.',
          'The result we liked most was FarePerPerson. We created it ourselves in Section 5, and it came second, with an importance of 0.1653. It even beat the original fare column. Features that look weak in both checks can be dropped. Now Abdul Wahid checks the final result.'
        ],
        code: 'from sklearn.ensemble import RandomForestClassifier\nmodel = RandomForestClassifier(n_estimators=300, random_state=42)\nmodel.fit(X_train, y_train)\nimportance = pd.Series(model.feature_importances_, index=X_train.columns)\nprint(importance.sort_values(ascending=False).round(4))',
        figures: [
          { src: '/writing/feature-engineering/correlation-heatmap.png', alt: 'Correlation heatmap of the engineered Titanic features', caption: 'Figure 3. Correlation heatmap of the engineered features. Darker cells show stronger relationships. Image by the authors.' },
          { src: '/writing/feature-engineering/feature-importance.png', alt: 'Random Forest feature importance bar chart', caption: 'Figure 4. Random Forest feature importances. The created feature FarePerPerson ranks second. Image by the authors.' }
        ] },
      { heading: '7. End-to-End Example: Before and After Feature Engineering', byline: 'By Abdul Wahid',
        paragraphs: [
          'All this work had one goal: better predictions. So we tested it. We trained the same Random Forest model two times, on the same train/test split. The only change was the features.',
          'In the "before" run, the model got only five raw number columns. Missing ages were filled with the median. We left the text columns out, because a model cannot read raw text. We know this is not fully fair. There is useful information in that text. But that is exactly the problem feature engineering solves [4].',
          'Accuracy went from 60.89% to 80.45%. That is a jump of 19.55 points, and we did not change the model at all. Table 1 in the PDF shows this side by side. We also tried Logistic Regression on the same engineered features, and it reached 83.80%, even better than the Random Forest. Good features help every model, even a simple one [1][5].'
        ],
        code: 'from sklearn.metrics import accuracy_score\nbefore.fit(X_raw_train, y_train)\nafter.fit(X_train, y_train)\nprint(accuracy_score(y_test, before.predict(X_raw_test)))\nprint(accuracy_score(y_test, after.predict(X_test)))\n# 0.6089\n# 0.8045' },
      { heading: 'Key Takeaways', byline: 'By Abdul Wahid, Husna, Moazzam Ali, and Areej',
        paragraphs: ['The short version of what this experiment showed, in numbers we measured ourselves.'],
        bullets: [
          'Raw data needs work before a model can use it: change text to numbers, scale the columns, and handle extreme values.',
          'A feature we create can beat a raw column. FarePerPerson came second in importance (0.1653), above the original fare.',
          'Simple features can show strong patterns. Survival was 30.35% for people travelling alone and 50.56% for people with family.',
          'With the same model and the same split, accuracy rose from 60.89% to 80.45% (+19.55 points).',
          'Good features help simple models too. Logistic Regression reached 83.80%.',
          'Always test in a fair way, and say clearly what the model could and could not see.'
        ] },
      { heading: 'Conclusion', byline: 'By Abdul Wahid, Husna, Moazzam Ali, and Areej',
        paragraphs: [
          'We started with messy Titanic data. There was text a model cannot read, missing values, very high fares, and useful information hidden inside the ticket price. Step by step, we encoded, scaled, handled outliers, created new features, and kept the strongest ones. The result was clear: accuracy improved from 60.89% to 80.45%.',
          'This is not only true for the Titanic. In most projects, the biggest gain does not come from a bigger model. It comes from understanding the data and making better features. Try this same process on your own dataset. Just measure the before and after in a fair way, like we did.'
        ] },
      { heading: 'Author Contributions',
        paragraphs: ['This article was written by the GDG On Campus CUI Attock AI/ML Team for Month 1. Tags: Machine Learning, Feature Engineering, Python, scikit-learn, Data Science.'],
        bullets: [
          'Abdul Wahid: 4. Handling Outliers; 7. End-to-End Example',
          'Husna: 1. Introduction; 5. Creating New Features (with Areej)',
          'Moazzam Ali: 3. Feature Scaling; 6. Feature Selection',
          'Areej: 2. Encoding; 5. Creating New Features (with Husna)'
        ] }
    ],
    references: [
      { label: '[1] A. Zheng and A. Casari, Feature Engineering for Machine Learning: Principles and Techniques for Data Scientists. Sebastopol, CA, USA: O\'Reilly Media, 2018.', href: 'https://www.oreilly.com/library/view/feature-engineering-for/9781491953235/' },
      { label: '[2] scikit-learn developers, "Preprocessing data," scikit-learn documentation.', href: 'https://scikit-learn.org/stable/modules/preprocessing.html' },
      { label: '[3] M. Kuhn and K. Johnson, Feature Engineering and Selection: A Practical Approach for Predictive Models. Boca Raton, FL, USA: CRC Press, 2019.', href: 'https://www.routledge.com/Feature-Engineering-and-Selection-A-Practical-Approach-for-Predictive-Models/Kuhn-Johnson/p/book/9781138079229' },
      { label: '[4] A. Géron, Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow, 3rd ed. Sebastopol, CA, USA: O\'Reilly Media, 2022.', href: 'https://www.oreilly.com/library/view/hands-on-machine-learning/9781098125967/' },
      { label: '[5] Kaggle, "Feature Engineering," Kaggle Learn.', href: 'https://www.kaggle.com/learn/feature-engineering' },
      { label: '[6] M. Waskom et al., "seaborn: statistical data visualization," Journal of Open Source Software, vol. 6, no. 60, p. 3021, 2021. Titanic dataset loaded with seaborn.load_dataset("titanic"); original data from Encyclopedia Titanica.', href: 'https://doi.org/10.21105/joss.03021' }
    ]
  },
  {
    slug: 'accuracy-is-not-a-model-evaluation-plan', title: 'Accuracy is not a model evaluation plan',
    deck: 'A practical checklist for evaluating classifiers without hiding the trade-offs that matter.', category: 'Machine Learning', date: '2026-10-14', readTime: '6 min read', status: 'Published', projectSlugs: ['customer-churn-prediction', 'medisight-ai'],
    sections: [
      { heading: 'Start with the decision, not the score', paragraphs: ['A metric is useful only in relation to the decision a model will support. Before selecting a score, write down what a false positive and a false negative cost in the target setting. The same classifier can be acceptable for one workflow and harmful in another.', 'This is especially important when the classes are imbalanced. A model that predicts the majority class can achieve a high accuracy while failing to identify the cases the project was meant to find.'] },
      { heading: 'Use a small, complementary metric set', paragraphs: ['Accuracy is the share of predictions that are correct. Precision asks how many positive predictions were correct; recall asks how many actual positives were found. F1 combines precision and recall through their harmonic mean. These metrics answer different questions, so they should not be treated as interchangeable.'], bullets: ['Inspect the confusion matrix and identify the positive class.', 'Report precision, recall, and F1 alongside accuracy when positive-class errors matter.', 'State the split strategy and keep test data out of model selection.', 'Compare against a simple baseline before celebrating a more complex model.'] },
      { heading: 'Thresholds are part of the model behaviour', paragraphs: ['Many classifiers output scores that are converted into class labels using a threshold. Moving that threshold changes the balance between precision and recall. If a project reports only one metric at the default threshold, readers may miss a meaningful part of the decision process.', 'Threshold selection should happen on validation data and reflect the use case. A threshold chosen after repeatedly inspecting the test set can make the reported test result optimistic.'] },
      { heading: 'Make the evidence reproducible', paragraphs: ['A credible evaluation report should identify the dataset, target label, preprocessing, train/validation/test strategy, baseline, selected metric, and limitations. Where experiments are repeated, record configuration and results so comparisons do not depend on memory or notebook execution order.', 'For healthcare, finance, hiring, or other high-impact contexts, predictive performance alone is not evidence that a model is safe or appropriate to deploy. Data representativeness, calibration, subgroup behaviour, monitoring, and human oversight need separate consideration.'] },
      { heading: 'A compact review checklist', paragraphs: ['Before publishing a result, ask: does the metric match the decision; is the baseline credible; was the test set held out; are the positive class and threshold explicit; and are the limits of the data clear? If any answer is missing, the next step is not a bigger model. It is better evidence.'] }
    ],
    references: [
      { label: 'scikit-learn: Model evaluation', href: 'https://scikit-learn.org/stable/modules/model_evaluation.html' },
      { label: 'scikit-learn: Classification metrics', href: 'https://scikit-learn.org/stable/modules/generated/sklearn.metrics.classification_report.html' },
      { label: 'NIST AI Risk Management Framework', href: 'https://www.nist.gov/itl/ai-risk-management-framework' }
    ]
  },
  {
    slug: 'what-explainability-can-and-cannot-tell-you', title: 'What explainability can, and cannot, tell you',
    deck: 'Feature attribution is a lens on model behaviour, not a shortcut to causality or trust.', category: 'Explainable AI', date: '2026-10-14', readTime: '5 min read', status: 'Published', projectSlugs: ['medisight-ai'],
    sections: [
      { heading: 'An explanation answers a narrower question', paragraphs: ['Feature-attribution methods can help inspect which inputs contributed to a model output under a defined explanation method. That is valuable for debugging, model review, and communicating behaviour. It does not automatically explain the real-world process that generated the outcome.', 'A feature can be influential because it is correlated with a meaningful variable, because it proxies for a sensitive attribute, or because the training data contains a spurious pattern. Attribution alone cannot tell you which story is true.'] },
      { heading: 'Check the context around an attribution', paragraphs: ['Before interpreting an explanation, record the model version, background/reference data, target, preprocessing path, and whether the explanation is local or global. Different choices can change what a chart means.', 'Correlated features complicate interpretation because information can be shared across inputs. A ranked bar chart can look precise while concealing uncertainty or instability.'] },
      { heading: 'Treat explanation as one piece of evidence', paragraphs: ['Combine attribution with error analysis, subgroup checks, domain review, and tests for data leakage. If an explanation is used in a high-impact setting, validate whether intended users understand it and whether it improves the decision process.', 'For a healthcare-oriented prototype such as MediSight AI, SHAP helps inspect model behaviour. It does not establish clinical validity, prove causality, or replace a clinician. Those claims require evidence beyond an attribution plot.'] }
    ],
    references: [
      { label: 'SHAP documentation', href: 'https://shap.readthedocs.io/en/latest/' },
      { label: 'NIST AI Risk Management Framework', href: 'https://www.nist.gov/itl/ai-risk-management-framework' }
    ]
  }
];
articleSchema.array().parse(articles);

export function getArticle(slug: string): Article | undefined { return articles.find((article) => article.slug === slug); }
