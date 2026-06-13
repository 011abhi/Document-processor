import tiktoken
from typing import List


MAX_TOKENS = 6000
ENCODING = "cl100k_base"


def count_tokens(text: str) -> int: #counnt the number of token in the text using tiktoken library and return the count 
    encoding = tiktoken.get_encoding(ENCODING)
    return len(encoding.encode(text))


def needs_chunking(text: str) -> bool:#if the reaction is too long then chuck it into small chunks and return true or false
    return count_tokens(text) > MAX_TOKENS


def split_into_chunks(text: str) -> List[str]: #split text into chunks that fits within max tokens  returns. the list of text chunk each under max tokens
    """
    Args:
        text: full OCR text from the document
    """
    if not needs_chunking(text):
        return [text]

    lines = text.split('\n')
    chunks = []
    current_chunk = []
    current_tokens = 0

    for line in lines:
        line_tokens = count_tokens(line)

        if current_tokens + line_tokens > MAX_TOKENS:
            if current_chunk:
                chunks.append('\n'.join(current_chunk))
            current_chunk = [line]
            current_tokens = line_tokens
        else:
            current_chunk.append(line)
            current_tokens += line_tokens

    if current_chunk:
        chunks.append('\n'.join(current_chunk))

    return chunks


def merge_extractions(extractions: list) -> dict: 
    if not extractions:
        return {}

    merged = {}
    conflicts = {}

    for extraction in extractions: # merage the extended data from the list of extraction and return the merged data and conflicts if any 
        data = extraction.model_dump()
        for field, value in data.items():
            if value is None:
                continue
            if field not in merged:
                merged[field] = value
            elif merged[field] != value:
                if field not in conflicts:
                    conflicts[field] = [merged[field]]
                conflicts[field].append(value)

    return {
        "merged_fields": merged,
        "conflicts": conflicts,
        "had_conflicts": len(conflicts) > 0
    }