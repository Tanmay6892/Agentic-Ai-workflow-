Asks questions one at a time, as an AI assistant or onboarding flow would.

## Usage

```ts
import { HlmConversationImports } from '@zadex/helm/conversation';
```

```html
<form brnQuestionnaire>
  <fieldset brnQuestionnaireItem name="role" required>
    <legend brnQuestionnaireTitle>What is your role?</legend>
    <div brnQuestionnaireChoices>
      <label brnQuestionnaireChoice value="Designer"><input brnQuestionnaireChoiceInput /><span brnQuestionnaireChoiceLabel>Designer</span></label>
    </div>
    <p brnQuestionnaireError>Choose an answer.</p>
  </fieldset>
  <button brnQuestionnaireNext>Next</button>
</form>
```

## API

| Input | Values | Default |
|---|---|---|
| see Usage | attributes and parts | - |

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
