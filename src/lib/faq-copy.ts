export function faqAnswer(answer: string, areas: string[], separator: string) {
  return answer.replace(/\{areaCount\}|\{areaExamples\}/g, (token) =>
    token === "{areaCount}" ? String(areas.length) : areas.slice(0, 4).join(separator),
  );
}
