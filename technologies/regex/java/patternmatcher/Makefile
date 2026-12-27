.PHONY: compile test run run-all clean

MAIN ?= com.ps.patternmatcher.matcher.Ex1Matches

compile:
	mvn -q compile

test:
	mvn -q test

run: compile
	java -cp target/classes $(MAIN)

run-all: compile
	@find target/classes -name '*.class' \
		| sed 's|^target/classes/||; s|\.class$$||; s|/|.|g' \
		| grep -v '\$$' \
		| sort \
		| xargs -I{} sh -c 'echo "=== {} ==="; java -cp target/classes "{}"'

clean:
	mvn -q clean