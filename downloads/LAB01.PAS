program Lab01;
var
  m, n, temp: Integer;
  i: LongInt;
  sumFor, sumWhile, sumRepeat: LongInt;
begin
  Write('m = '); ReadLn(m);
  Write('n = '); ReadLn(n);
  if m > n then
  begin
    temp := m;
    m := n;
    n := temp;
  end;

  sumFor := 0;
  for i := m to n do
    if i mod 3 = 0 then sumFor := sumFor + i;

  sumWhile := 0;
  i := m;
  while i <= n do
  begin
    if i mod 3 = 0 then sumWhile := sumWhile + i;
    Inc(i);
  end;

  sumRepeat := 0;
  i := m;
  repeat
    if i mod 3 = 0 then sumRepeat := sumRepeat + i;
    Inc(i);
  until i > n;

  WriteLn('For:    ', sumFor);
  WriteLn('While:  ', sumWhile);
  WriteLn('Repeat: ', sumRepeat);
  ReadLn;
end.
