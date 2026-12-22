function withoutNinthDigit(phone: string) {
  return phone.replace(/\D/g, "").replace(/^55(\d{2})9(\d{8})$/, "55$1$2");
}

export function isSamePhone(first: string, second: string) {
  return withoutNinthDigit(first) === withoutNinthDigit(second);
}
