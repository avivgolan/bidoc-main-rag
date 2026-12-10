const RETIRING_LITE_MODEL = /^(?:openai\/)?(?:gpt-4o-mini|gpt-4\.1-mini|gpt-5-nano|gpt-5\.4-nano)(?:-\d{4}-\d{2}-\d{2})?$/;
const RETIRING_FULL_MODEL = /^(?:openai\/)?(?:gpt-4o|gpt-4\.1|gpt-5-mini)(?:-\d{4}-\d{2}-\d{2})?$/;
const RETIRING_REASONING_MODEL = /^(?:openai\/)?(?:gpt-5(?:-pro|\.1|\.3-codex)?|o3(?:-pro)?)(?:-\d{4}-\d{2}-\d{2})?$/

export function replaceRetiringModel(model) {
  if (RETIRING_REASONING_MODEL.test(model)) return "openai/gpt-6.2-sol";
  if (RETIRING_LITE_MODEL.test(model)) return "openai/gpt-6-luna";
  if (RETIRING_FULL_MODEL.test(model)) return "openai/gpt-6.1-terra";
  return model;
}

export function gpt6Reasoning(model, reasoning) {
  if (model === "openai/gpt-6.2-sol") {
    const effort = reasoning?.effort === "none" ? "low" : reasoning?.effort ?? "low";
    return { effort, exclude: reasoning?.exclude ?? true };
  }
  if (model === "openai/gpt-6-luna" || model === "openai/gpt-6.1-terra") {
    return { effort: reasoning?.effort ?? "none", exclude: reasoning?.exclude ?? true };
  }
  return null;
}
