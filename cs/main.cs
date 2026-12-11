Console.Write("Enter filename to be read: ");
var fileName = Console.ReadLine();
string text = string.Empty;

try
{
    using (var reader = new StreamReader("path_to_your_file.txt"))
    {
        text = reader.ReadToEnd();
    }
}
catch (Exception ex)
{
    Console.WriteLine(ex.Message);
}

