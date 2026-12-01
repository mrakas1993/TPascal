program Lab05;
const
  Ones: array[1..9] of String[12] =
    ('один', 'два', 'три', 'четыре', 'пять',
     'шесть', 'семь', 'восемь', 'девять');
  Teens: array[10..19] of String[15] =
    ('десять', 'одиннадцать', 'двенадцать', 'тринадцать',
     'четырнадцать', 'пятнадцать', 'шестнадцать',
     'семнадцать', 'восемнадцать', 'девятнадцать');
  Tens: array[2..9] of String[15] =
    ('двадцать', 'тридцать', 'сорок', 'пятьдесят',
     'шестьдесят', 'семьдесят', 'восемьдесят', 'девяносто');
type TNumber = 1..99;
var
  n: Integer;
  value: TNumber;
begin
  Write('N (1..99): '); ReadLn(n);
  if (n < 1) or (n > 99) then
  begin
    WriteLn('N must be in 1..99');
    ReadLn;
    Halt(1);
  end;
  value := n;
  if value < 10 then
    WriteLn(Ones[value])
  else if value < 20 then
    WriteLn(Teens[value])
  else
  begin
    Write(Tens[value div 10]);
    if value mod 10 <> 0 then Write(' ', Ones[value mod 10]);
    WriteLn;
  end;
  ReadLn;
end.
