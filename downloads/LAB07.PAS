program Lab07;
const MaxN = 20;
type
  TMonitor = record
    Model: String[25];
    Price: Real;
  end;
  TMonitorArray = array[1..MaxN] of TMonitor;
  TMonitorFile = file of TMonitor;
var
  monitors: TMonitorArray;
  one: TMonitor;
  f: TMonitorFile;
  n, i: Integer;
begin
  Write('Number of monitors (1..20): '); ReadLn(n);
  if (n < 1) or (n > MaxN) then Halt(1);
  for i := 1 to n do
  begin
    Write('Model ', i, ': '); ReadLn(monitors[i].Model);
    Write('Price ', i, ': '); ReadLn(monitors[i].Price);
  end;

  Assign(f, 'MONITOR.DAT');
  Rewrite(f);
  for i := 1 to n do Write(f, monitors[i]);
  Close(f);

  Reset(f);
  WriteLn('Read directly from MONITOR.DAT:');
  WriteLn('Model':25, 'Price':12);
  while not Eof(f) do
  begin
    Read(f, one);
    WriteLn(one.Model:25, one.Price:12:2);
  end;
  Close(f);
  ReadLn;
end.
