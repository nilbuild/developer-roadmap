# CSV Processing

A quoted CSV field can contain line breaks, so reading the file one line at a time can split a single record. In PHP 8+, start with an empty `$rows` array and a file stream `$stream` open for reading. Use `while (($row = fgetcsv($stream, escape: '')) !== false) { $rows[] = $row; }` to read complete records. Use `fputcsv()` to write a record.

Visit the following resources to learn more:

- [@official@fgetcsv](https://www.php.net/manual/en/function.fgetcsv.php)
- [@official@fputcsv](https://www.php.net/manual/en/function.fputcsv.php)