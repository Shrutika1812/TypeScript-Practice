function showValue<T>(value: T): void {
  alert(value);
}

function showString(): void {
  showValue<string>("Hello Shrutika");
}

function showNumber(): void {
  showValue<number>(100);
}
