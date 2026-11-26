program Lab04;
const MaxN = 20;
type
  TMonitor = record
    Model: String[25];
    Price: Real;
  end;
  TMonitorArray = array[1..MaxN] of TMonitor;
var
  monitors: TMonitorArray;
  n, i: Integer;
begin
  Write('Number of monitors (1..20): '); ReadLn(n);
  if (n < 1) or (n > MaxN) then Halt(1);
  for i := 1 to n do
  begin
    Write('Model ', i, ': '); ReadLn(monitors[i].Model);
    Write('Price ', i, ': '); ReadLn(monitors[i].Price);
  end;

  WriteLn('Model':25, 'Price':12);
  for i := 1 to n do
    WriteLn(monitors[i].Model:25, monitors[i].Price:12:2);
  ReadLn;
end.
