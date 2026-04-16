# Nzeru Content Model

## Role model

`Role`

- `id`
- `label`
- `title`
- `description`
- `primaryNeeds[]`
- `keyRisks[]`

## Toolkit model

`Toolkit`

- `slug`
- `title`
- `shortDescription`
- `audience[]`
- `category`
- `level`
- `useCases[]`
- `risks[]`
- `ethicalCheckpoint`
- `nextToolkitRecommendation`
- `whatThisHelpsWith`
- `whoItIsFor[]`
- `whenToUse[]`
- `whenNotToUse[]`
- `methodSteps[]`
- `commonMistakes[]`
- `scenario`
- `selfCheck`

## Principle model

`Principle`

- `slug`
- `title`
- `description`

## Resource model

`Resource`

- `slug`
- `title`
- `description`
- `type`
- `audience[]`
- `format`

## Pathway model

`Pathway`

- `slug`
- `role`
- `summary`
- `useCases[]`
- `risks[]`
- `suggestedToolkits[]`
- `learningSequence[]`

## Localization considerations

The content is Portuguese first, but the structure is English-ready because:

- data is centralized in collections rather than hardcoded page-by-page
- route labels and content can be moved behind a locale layer later
- card and section components are not tied to one language shape
