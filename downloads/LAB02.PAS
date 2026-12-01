program Lab02;
const MaxN = 30;
type TNumbers = array[1..MaxN] of Real;
var
  aCase, aIf: TNumbers;
  n, i, mode: Integer;
  maxValue, p, s: Real;
begin
  Write('Number of elements (1..30): '); ReadLn(n);
  if (n < 1) or (n > MaxN) then Halt(1);
  for i := 1 to n do
  begin
    Write('a[', i, '] = '); ReadLn(aCase[i]);
    aIf[i] := aCase[i];
  end;

  maxValue := aCase[1];
  for i := 2 to n do
    if aCase[i] > maxValue then maxValue := aCase[i];
  if maxValue > 10 then mode := 1
  else if maxValue >= 5 then mode := 2
  else mode := 3;

  WriteLn('CASE version:');
  case mode of
    1: begin
         p := 1;
         for i := 1 to n do p := p * aCase[i];
         WriteLn('Product = ', p:12:2);
       end;
    2: begin
         s := 0;
         for i := 1 to n do s := s + aCase[i];
         WriteLn('Sum = ', s:12:2);
       end;
    3: begin
         for i := 1 to n do aCase[i] := 0;
         WriteLn('Maximum < 5: array set to zero');
         for i := 1 to n do Write(aCase[i]:8:2);
         WriteLn;
       end;
  end;

  WriteLn('IF version:');
  if maxValue > 10 then
  begin
    p := 1;
    for i := 1 to n do p := p * aIf[i];
    WriteLn('Product = ', p:12:2);
  end
  else if maxValue >= 5 then
  begin
    s := 0;
    for i := 1 to n do s := s + aIf[i];
    WriteLn('Sum = ', s:12:2);
  end
  else
  begin
    for i := 1 to n do aIf[i] := 0;
    WriteLn('Maximum < 5: array set to zero');
    for i := 1 to n do Write(aIf[i]:8:2);
    WriteLn;
  end;
  ReadLn;
end.
