# drizzle-orm changes

### Change 33

`parsers` applies to `>=0.30.0 <1.0.0`. Checked through `0.45.4`. Guide 2.

- Look for Code that passes a postgres client to drizzle and also relies on the timestamp entry in its parsers option to produce Date objects
- **Why** The timestamp entry in parsers returns a string after the client is passed to drizzle
- **Fix** A separate postgres client that is not passed to drizzle has a timestamp entry in parsers that produces Date objects

### Change 34

`parsers` applies to `>=0.30.0 <1.0.0`. Checked through `0.45.4`. Guide 2.

- Look for A postgres client with a custom time entry in parsers that is passed to drizzle
- **Why** The time entry in parsers returns an unconverted string after the client is passed to drizzle
- **Fix** Convert the time string in the calling code after the parsers entry returns it

### Change 35

`parsers` applies to `>=0.30.0 <1.0.0`. Checked through `0.45.4`. Guide 2.

- Look for Code that passes a postgres client to drizzle and also treats dates parsed by that client as Date objects
- **Why** After the client is passed to drizzle, its date entry in parsers returns a string, so a Date method call on the result fails with TypeError
- **Fix** Date values read from the client need conversion from string to Date before any Date method call, which a date column in date mode can do

### Change 36

`prepare` applies to `>=0.41.0 <1.0.0`. Checked through `0.45.4`. Guide 7.

- Look for sql-js code that relies on prepare creating the database statement immediately
- **Why** The prepare call on a sql-js query no longer creates a database statement
- **Fix** Code that depends on the database statement can wait for execution of the query returned by prepare

### Change 37

`select` applies to `>=0.29.0 <1.0.0`. Checked through `0.45.4`. Guide 1.

- Look for A select query builder on which having is called more than once
- **Why** The select query builder type has no having method after having has been called
- **Fix** Call $dynamic on the select query builder before the repeated having calls

### Change 38

`select` applies to `>=0.29.0 <1.0.0`. Checked through `0.45.4`. Guide 1.

- Look for A select query builder on which orderBy is called more than once
- **Why** The select query builder type has no orderBy method after orderBy has been called
- **Fix** Call $dynamic on the select query builder before the repeated orderBy calls

### Change 39

`select` applies to `>=0.29.0 <1.0.0`. Checked through `0.45.4`. Guide 1.

- Look for A select query builder on which groupBy is called more than once
- **Why** The select query builder type has no groupBy method after groupBy has been called
- **Fix** Call $dynamic on the select query builder before the repeated groupBy calls

### Change 40

`serializers` applies to `>=0.30.0 <1.0.0`. Checked through `0.45.4`. Guide 2.

- Look for Date objects given to the client serializers for timestamp with time zone after the client is passed to drizzle
- **Why** The client serializers return a Date object for timestamp with time zone where they returned a string
- **Fix** The caller can convert the Date with toISOString so that the client serializers receive a string

### Change 41

`serializers` applies to `>=0.30.0 <1.0.0`. Checked through `0.45.4`. Guide 2.

- Look for Date objects passed to the serializers entry for the date type on a client already given to drizzle
- **Why** The serializers entry for the date type returns a Date object unchanged after drizzle receives the client
- **Fix** The serializers entry for the date type returns a string when the caller supplies the toISOString result of the Date object

### Change 42

`serializers` applies to `>=0.30.0 <1.0.0`. Checked through `0.45.4`. Guide 2.

- Look for A postgres client with a custom time serializer in its options that is given to Drizzle
- **Why** The serializers entry for the time type returns its input unchanged after Drizzle receives the client
- **Fix** The caller can format the time value as a string before the serializers entry receives it

### Change 43

`serializers` applies to `>=0.30.0 <1.0.0`. Checked through `0.45.4`. Guide 2.

- Look for Date objects used as timestamp parameters on a Postgres client that is also passed to drizzle
- **Why** The timestamp entry in serializers returns a Date object unchanged once the client has been passed to drizzle
- **Fix** Timestamp parameters on the shared client need to be strings before they reach serializers

### Change 44

`timestamp` applies to `>=0.41.0 <1.0.0`. Checked through `0.45.4`. Guide 7.

- Look for SQL string queries on the node-postgres driver whose result rows have a timestamp array column used as an array
- **Why** The timestamp array column in the result rows of a SQL string query is no longer an array
- **Fix** Read the column through db.select with a timestamp array column, which decodes the value into an array

### Change 45

`timestamp` applies to `>=0.30.0 <1.0.0`. Checked through `0.45.4`. Guide 2.

- Look for timestamp columns with withTimezone whose mapped driver value is checked for a UTC date string suffix
- **Why** The mapped driver value of a timestamp column with withTimezone no longer has the UTC date string suffix
- **Fix** Code that reads the mapped driver value of a timestamp column with withTimezone needs to expect the toISOString format

### Change 46

`timestamp_with_timezone` applies to `>=0.41.0 <1.0.0`. Checked through `0.45.4`. Guide 7.

- Look for SQL string queries on node-postgres that read a timestamp with time zone array column as a JavaScript array
- **Why** The timestamp_with_timezone array column in a raw SQL result is not a JavaScript array
- **Fix** Read the column through a typed select on a table that declares it as a timestamp array with the withTimezone option

### Change 47

`where` applies to `>=0.29.0 <1.0.0`. Checked through `0.45.4`. Guide 1.

- Look for A let variable holding a select query that is reassigned to the result of where
- **Why** The result of where no longer has the type of the select query variable outside dynamic mode
- **Fix** Call $dynamic on the select query before storing it in the variable that is reassigned

### Change 48

`where` applies to `>=0.29.0 <1.0.0`. Checked through `0.45.4`. Guide 1.

- Look for A select query builder that calls where a second time
- **Why** The second where call on a select query builder no longer compiles
- **Fix** The query builder accepts repeated where calls after $dynamic is called on it

### Change 49

`where` applies to `>=0.29.0 <1.0.0`. Checked through `0.45.4`. Guide 1.

- Look for An update query builder on which where is called more than once
- **Why** The update query builder type has no where method after where has been called
- **Fix** Call $dynamic on the update query builder before the repeated where calls
