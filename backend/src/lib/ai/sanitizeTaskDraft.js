const priorities = new Set(["Low", "Medium", "High"]);
const statuses = new Set(["Pending", "In Progress", "Completed"]);
const controlCharacters = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

function cleanText(value, minLength, maxLength) {
  if (typeof value !== "string") return null;

  const cleaned = value.replace(controlCharacters, "").trim();
  return cleaned.length >= minLength && cleaned.length <= maxLength
    ? cleaned
    : null;
}

function isValidDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function sanitizeTaskDraft(responseBody) {
  const content = responseBody?.candidates?.[0]?.content?.parts
    ?.map((part) => (typeof part.text === "string" ? part.text : ""))
    .join("");
  if (!content) return null;

  let draft;
  try {
    draft = JSON.parse(content);
  } catch {
    return null;
  }

  if (!draft || typeof draft !== "object" || Array.isArray(draft)) {
    return null;
  }

  const title = cleanText(draft.title, 3, 120);
  const description = cleanText(draft.description, 10, 2000);
  const assignedEmployee = cleanText(draft.assignedEmployee, 1, 100);
  if (
    !title ||
    !description ||
    !assignedEmployee ||
    !priorities.has(draft.priority) ||
    !statuses.has(draft.status) ||
    !isValidDate(draft.dueDate)
  ) {
    return null;
  }

  return {
    title,
    description,
    assignedEmployee,
    priority: draft.priority,
    dueDate: draft.dueDate,
    status: draft.status,
  };
}
