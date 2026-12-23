Asks questions one at a time, as an AI assistant or onboarding flow would.

## Usage

```ts
import { HlmQuestionnaireImports } from '@zadex/helm/questionnaire';
import { HlmButtonImports } from '@zadex/helm/button';
```

```html
<form hlmQuestionnaire>
  <fieldset hlmQuestionnaireItem name="role" required>
    <legend hlmQuestionnaireTitle>What is your role?</legend>
    <div hlmQuestionnaireChoices>
      <label hlmQuestionnaireChoice value="Designer"><input hlmQuestionnaireChoiceInput /><span hlmQuestionnaireChoiceLabel>Designer</span></label>
    </div>
    <p hlmQuestionnaireError>Choose an answer.</p>
  </fieldset>
  <button hlmBtn hlmQuestionnaireNext type="button">Next</button>
</form>
```

## API

| Part | Inputs | Default |
|---|---|---|
| `form[hlmQuestionnaire]` | items, defaultItem, item, shortcuts, noValidate | - |
| `fieldset[hlmQuestionnaireItem]` | name, multiple, required, disabled, itemInvalid, aria-describedby, aria-keyshortcuts | - |
| `legend[hlmQuestionnaireTitle]` | no inputs | - |
| `[hlmQuestionnaireChoices]` | no inputs | - |
| `label[hlmQuestionnaireChoice]` | value, disabled, defaultChecked, checked | - |
| `input[hlmQuestionnaireChoiceInput]` | no inputs | - |
| `[hlmQuestionnaireChoiceLabel]` | no inputs | - |
| `[hlmQuestionnaireError]` | id, requiredMessage, optionalMessage | - |
| `button[hlmQuestionnaireNext]` | disabled | - |

## Do

- Show progress and allow going back.

## Don't

- Don't ask what you can already infer.

## Accessibility

Native fieldsets and inputs; errors are tied to the question.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-action-strong, color-background-action-subtle, color-border-default, color-ring-focus, color-text-default |
| Space and size | space-10, space-12, space-8 |
| Shape, type and depth | border-width-sm, font-sans, font-size-md, font-weight-medium, line-height-md, radius-lg, ring-width-md |
