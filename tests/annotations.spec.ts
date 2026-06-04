/*

Annotations:

1. test.skip() - Marks the test as skipped, meaning it will not be executed when the test suite runs. This is useful for temporarily disabling tests without deleting them. - Yes

2. test.fail() - Marks the test as expected to fail, meaning it is anticipated to fail when the test suite runs. This is useful for tests that are known to be broken but are not yet fixed. - No

3. test.only() - Marks the test as the only one to be executed, meaning that when the test suite runs, only this test will be executed while all others will be ignored. This is useful for focusing on a specific test during development or debugging. - Yes

4. test.slow() - Marks the test as slow, meaning it is expected to take longer than usual to execute. Playwright will by default the triples the test timeout. - Yes


5. test.describe() - Used to group related tests together, allowing for better organization and readability of the test suite.  - Yes

6. test.step() - Used to define a step within a test, allowing for better organization and readability of the test case. Steps can be nested within each other to create a hierarchical structure. - Yes

7. test.describe.configure() - Used to configure the behavior of a test suite, such as setting the mode (e.g., 'serial' or 'parallel') and timeout for the tests within that suite. - Yes

*/