program Lab08;
const MaxN = 30;
type TNumbers = array[1..MaxN] of Real;
var
  aCase, aIf: TNumbers;
  n, i, mode: Integer;

function Classify(var a: TNumbers; size: Integer): Integer;
var i: Integer; biggest: Real;
begin
  biggest := a[1];
  for i := 2 to size do
    if a[i] > biggest then biggest := a[i];
  if biggest > 10 then Classify := 1
  else if biggest >= 5 then Classify := 2
  else Classify := 3;
end;

function Product(var a: TNumbers; size: Integer): Real;
var i: Integer; resultValue: Real;
begin
  resultValue := 1;
  for i := 1 to size do resultValue := resultValue * a[i];
  Product := resultValue;
end;

function Sum(var a: TNumbers; size: Integer): Real;
var i: Integer; resultValue: Real;
begin
  resultValue := 0;
  for i := 1 to size do resultValue := resultValue + a[i];
  Sum := resultValue;
end;

procedure ZeroAndPrint(var a: TNumbers; size: Integer);
var i: Integer;
begin
  for i := 1 to size do a[i] := 0;
  WriteLn('Maximum < 5: array set to zero');
  for i := 1 to size do Write(a[i]:8:2);
  WriteLn;
end;

procedure ProcessCase(var a: TNumbers; size, choice: Integer);
begin
  WriteLn('CASE version:');
  case choice of
    1: WriteLn('Product = ', Product(a, size):12:2);
    2: WriteLn('Sum = ', Sum(a, size):12:2);
    3: ZeroAndPrint(a, size);
  end;
end;

procedure ProcessIf(var a: TNumbers; size, choice: Integer);
begin
  WriteLn('IF version:');
  if choice = 1 then
    WriteLn('Product = ', Product(a, size):12:2)
  else if choice = 2 then
    WriteLn('Sum = ', Sum(a, size):12:2)
  else ZeroAndPrint(a, size);
end;

begin
  Write('Number of elements (1..30): '); ReadLn(n);
  if (n < 1) or (n > MaxN) then Halt(1);
  for i := 1 to n do
  begin
    Write('a[', i, '] = '); ReadLn(aCase[i]);
    aIf[i] := aCase[i];
  end;
  mode := Classify(aCase, n);
  ProcessCase(aCase, n, mode);
  ProcessIf(aIf, n, mode);
  ReadLn;
end.
