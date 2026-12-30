import type { TopicId } from "@/data/courses";
import { Logo, type Tool } from "@/components/Logo";

/** ตัวอย่างโค้ดของแต่ละหัวข้อ ผลลัพธ์มาจากการรันจริง: แก้โค้ดแล้วต้องรันใหม่และแก้ out ด้วย */
const CODE: Record<TopicId, { file: string; tool: Tool; code: string; out: string }> = {
  python: {
    file: "average.py", tool: "python",
    code: `scores = [72, 85, 90, 64]

def average(nums):
    return sum(nums) / len(nums)

print("คะแนนเฉลี่ย", average(scores))`,
    out: "คะแนนเฉลี่ย 77.75",
  },
  data: {
    file: "scores.py", tool: "pandas",
    code: `import pandas as pd

df = pd.DataFrame({
    "team": ["A", "B", "A", "B"],
    "score": [72, 85, 90, 64],
})
print(df.groupby("team").mean())`,
    out: `      score
team
A      81.0
B      74.5`,
  },
  ml: {
    file: "iris.py", tool: "scikitlearn",
    code: `from sklearn import datasets, neighbors

X, y = datasets.load_iris(return_X_y=True)
model = neighbors.KNeighborsClassifier()
model.fit(X[::2], y[::2])  # ครึ่งหนึ่งไว้สอน
print(model.score(X[1::2], y[1::2]))`,
    out: "0.9866666666666667",
  },
  kaggle: {
    file: "titanic.py", tool: "kaggle",
    code: `import pandas as pd

test = pd.read_csv("test.csv")
women = test["Sex"] == "female"
test["Survived"] = women.astype(int)
out = test[["PassengerId", "Survived"]]
out.to_csv("submission.csv", index=False)
print(out.shape)`,
    out: "(418, 2)",
  },
  deep: {
    file: "network.py", tool: "pytorch",
    code: `import torch
from torch import nn

model = nn.Sequential(
    nn.Linear(4, 16), nn.ReLU(),
    nn.Linear(16, 3),
)
print(model(torch.rand(8, 4)).shape)`,
    out: "torch.Size([8, 3])",
  },
  apply: {
    file: "digits.py", tool: "scikitlearn",
    code: `from sklearn import datasets, svm

# ภาพตัวเลขเขียนมือ 0 ถึง 9
X, y = datasets.load_digits(return_X_y=True)
model = svm.SVC().fit(X[:1000], y[:1000])
print(model.score(X[1000:], y[1000:]))`,
    out: "0.9598494353826851",
  },
  mock: {
    file: "timer.py", tool: "python",
    code: `hours = 4

for left in range(hours, 0, -1):
    print("เหลือ", left, "ชั่วโมง")

print("หมดเวลา ส่งคำตอบ")`,
    out: `เหลือ 4 ชั่วโมง
เหลือ 3 ชั่วโมง
เหลือ 2 ชั่วโมง
เหลือ 1 ชั่วโมง
หมดเวลา ส่งคำตอบ`,
  },
};

// ลำดับกลุ่มตรงกับชื่อคลาส: คอมเมนต์ ข้อความ คำสั่ง ตัวเลข ฟังก์ชัน
const TOKEN = /(#.*)|("[^"]*")|\b(import|from|as|def|return|for|in|True|False)\b|\b(\d+)\b|(\w+)(?=\()/g;
const KINDS = ["c", "s", "k", "n", "f"];

function paint(line: string) {
  const out: React.ReactNode[] = [];
  let at = 0;
  for (const m of line.matchAll(TOKEN)) {
    out.push(line.slice(at, m.index), <i key={m.index} className={`hl-${KINDS[m.slice(1).findIndex(Boolean)]}`}>{m[0]}</i>);
    at = m.index + m[0].length;
  }
  return [...out, line.slice(at)];
}

/** ภาพหน้าต่างเขียนโค้ด Python ของหัวข้อ (เป็นภาพประกอบ โปรแกรมอ่านจอข้ามไป) run = แสดงผลลัพธ์ด้วย */
export function CodeWindow({ topic, run }: { topic: TopicId; run?: boolean }) {
  const { file, tool, code, out } = CODE[topic];
  return (
    <span className="code" aria-hidden="true" lang="en">
      <span className="code-bar"><i /><i /><i /><span>{file}</span></span>
      <code>{code.split("\n").map((l, i) => <span key={i}>{paint(l)}{"\n"}</span>)}</code>
      {run && <span className="code-out"><b>ผลลัพธ์</b>{out}</span>}
      <Logo id={tool} />
    </span>
  );
}
