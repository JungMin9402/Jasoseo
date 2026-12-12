export const MAX_INPUT = 200;

export const STYLES = {
  plain: {
    label: "담백하게",
    hint: "과장 없이 깔끔한 자소서 문장",
    guide:
      "과장하지 말고, 사실은 그대로 두되 자기소개서에 어울리는 단정하고 성실한 문장으로 다듬으세요.",
  },
  classic: {
    label: "자소서답게",
    hint: "역량·성과·배운 점이 드러나게",
    guide:
      "전형적인 자기소개서 문체로 바꾸세요. 경험을 역량(책임감, 문제 해결, 소통, 주도성 등)과 배운 점으로 연결하고, 상황-행동-결과 흐름이 느껴지게 쓰세요.",
  },
  epic: {
    label: "과장 최대",
    hint: "웃음 주의, 거창함 최대치",
    guide:
      "웃기게 느껴질 만큼 거창하고 비장하게 부풀리세요. 사소한 일을 리더십, 위기관리, 글로벌 역량, 조직 혁신 같은 큰 말로 포장하되, 원래 무슨 일이었는지는 읽는 사람이 알아챌 수 있게 하세요.",
  },
} as const;

export type StyleKey = keyof typeof STYLES;

export function isStyleKey(v: unknown): v is StyleKey {
  return typeof v === "string" && v in STYLES;
}
