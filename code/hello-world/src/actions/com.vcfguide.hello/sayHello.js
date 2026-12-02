// com.vcfguide.hello/sayHello 1.0.1
// Returns Hello personName, this is vRO! and writes it to the log. With no name, greets the World. Sample for the Hello World page of the VCF Orchestrator Guide.
// Inputs: personName (string)
// Returns: string

// Returns a greeting and writes it to the log.
var who = personName ? personName : "World";
var greeting = "Hello " + who + ", this is vRO!";
System.log(greeting);
return greeting;
