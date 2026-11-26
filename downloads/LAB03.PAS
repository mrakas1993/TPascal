program Lab03;
const MaxSize = 10;
type TMatrix = array[1..MaxSize, 1..MaxSize] of Real;
var
  a, b, c: TMatrix;
  m, n, k, i, j, t: Integer;
begin
  Write('Rows of A (1..10): '); ReadLn(m);
  Write('Columns of A / rows of B (1..10): '); ReadLn(n);
  Write('Columns of B (1..10): '); ReadLn(k);
  if (m < 1) or (m > MaxSize) or
     (n < 1) or (n > MaxSize) or
     (k < 1) or (k > MaxSize) then Halt(1);

  for i := 1 to m do
    for j := 1 to n do
    begin
      Write('A[', i, ',', j, '] = '); ReadLn(a[i, j]);
    end;
  for i := 1 to n do
    for j := 1 to k do
    begin
      Write('B[', i, ',', j, '] = '); ReadLn(b[i, j]);
    end;

  for i := 1 to m do
    for j := 1 to k do
    begin
      c[i, j] := 0;
      for t := 1 to n do
        c[i, j] := c[i, j] + a[i, t] * b[t, j];
    end;

  WriteLn('A * B:');
  for i := 1 to m do
  begin
    for j := 1 to k do Write(c[i, j]:10:2);
    WriteLn;
  end;
  ReadLn;
end.
