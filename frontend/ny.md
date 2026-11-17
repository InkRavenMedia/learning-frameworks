# Knowledge page implementation plan

The **Documents** tab manages source material. The **Retrieval Playground** tab finds passages that match a question. Symfony lists SQLite documents with `GET /api/documents` and saves pasted notes with `POST /api/documents`. Vue displays saved rows alongside the browser library and opens saved documents in the inspector. File uploads, indexing, and retrieval currently use the browser workspace.

## Remaining features from easiest to hardest

1. [x] **Show accurate document metadata.** Return the file type derived from the saved filename. Remove the `sample` field from the Symfony response and the Knowledge rows. Use the same metadata for seeded and user-created documents, including filename, file type, size, date, status, and chunk count.
2. [x] **Open a saved document.** Add `GET /api/documents/{id}` and connect saved rows to the existing inspector. A pasted note should open after refreshing the page and show the original text and document details.
3. [ ] **Save uploaded files.** Connect the file picker and drag-and-drop to Symfony. Start with text and Markdown files up to 1 MiB each. Files and pasted notes should appear in the same saved library.
4. [ ] **Delete a saved document.** Connect the existing confirmation dialog to a delete endpoint. Verify that the row stays removed after a refresh. Once indexing is available, remove the document’s active chunks and preserve saved citation excerpts.
5. [ ] **Replace a duplicate document.** Detect an existing filename and ask before replacing its contents. Keep the document ID, record the new revision, and clear the previous revision’s active index.
6. [ ] **Preview and index chunks.** A chunk is a passage taken from the original text. Show how chunk size and overlap affect the preview, then store the passages when the user creates or rebuilds the index. Use stored indexing results for status and chunk count once server indexing is in place. Show progress, cancellation, errors, and retry states.
7. [ ] **Search indexed passages.** Search all ready documents or one selected document, with a configurable result limit. Use keyword matching first and display the matching passages and words.
8. [ ] **Inspect sources and search activity.** Let users open the exact excerpt behind a match and see the search’s activity record. Keep document and revision references so a saved excerpt remains readable after a document is replaced or deleted.
9. [ ] **Connect Chat’s Documents mode.** Keep the question and document scope when the user chooses **Try in Chat**. Have Chat use the same Symfony retrieval service and show citations from the saved library.
10. [ ] **Extract text from PDF and Word files.** Add the planned file formats, handle extraction errors, and feed the extracted text into the existing indexing flow.
