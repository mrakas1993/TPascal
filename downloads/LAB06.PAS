program Lab06;
var
  textLine: String;
  voiced: set of Char;
  i, count: Integer;
begin
  { CP866: b,v,g,d,zh,z,j,l,m,n,r in both cases }
  voiced := [#161, #162, #163, #164, #166, #167,
             #169, #171, #172, #173, #224,
             #129, #130, #131, #132, #134, #135,
             #137, #139, #140, #141, #144];
  Write('Text (one line, CP866): ');
  ReadLn(textLine);
  count := 0;
  for i := 1 to Length(textLine) do
    if textLine[i] in voiced then Inc(count);
  WriteLn('Voiced consonants: ', count);
  ReadLn;
end.
