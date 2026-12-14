# New contribution guide for blogs on Reuse Library

The reuse team has worked to develop a new easier method for non-technical contributors.

## Use these steps to add a blog to Reuse Library

1. Write your article with a writing tool such as Microsoft Word.
2. Open the [Govspeak converter](https://govspeak-preview.publishing.service.gov.uk/).
3. Paste your article into the converter.
4. Preview the converted article.
5. Copy the converted Markdown.
6. Open your preferred AI tool, such as Microsoft Copilot.
7. Paste the recommended prompt.
8. Paste your article in Govspeak format.
9. Ask the AI tool to create a code snippet.
10. Open the [blogPosts.ts file](https://github.com/ministryofjustice/gov-reuse/blob/main/server/data/blogPosts.ts) on GitHub.
11. Select Edit this file or the pencil icon.
12. Sign in if GitHub asks you to sign in.
13. Copy the code snippet.
14. Paste the snippet below const blogPosts: BlogPost[] = [
15. Select Commit changes….
16. Enter a commit message, such as “Add new blog”.
17. Enter an extended commit message if needed.
18. Change the branch name if needed.
19. Select Propose changes.
20. Edit the pull request title and description. Explain the change and add useful information for the reviewer.
21. Select Create pull request.
22. Copy the pull request URL.
23. Share the URL in #reuse-library-pr or #reuse-library Slack channels so maintainers can review and publish your blog.

### AI prompt for generating your code snippet

```text
Please create a code snippet for me to add a new blog to the reuse library which I can copy and paste into the file.
The file I need to add the entry to is: https://github.com/ministryofjustice/gov-reuse/blob/main/server/data/blogPosts.ts.
Here is the blog content:
```

Remember to paste your blog in Govspeak after this prompt.
