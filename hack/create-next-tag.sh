#!/bin/bash
#
# Tags the next version and pushes the tag.
#
# auto derives the bump from the conventional commits since the latest tag:
#   "type!:" or "BREAKING CHANGE:" -> major, feat -> minor, fix -> patch,
#   anything else (chore, ci, docs, ...) -> no release.
# While the version is 0.x, a breaking change bumps the minor version instead.
#
# Writes tag=vX.Y.Z to $GITHUB_OUTPUT when it creates a tag.

set -eo pipefail

if [[ $# -ne 1 ]]; then
  echo "Usage: ${0} [auto|patch|minor|major]"
  exit 1
fi

BUMP_TYPE="${1}"

case "${BUMP_TYPE}" in
  auto|patch|minor|major)
    ;;
  *)
    echo "Invalid bump type: ${BUMP_TYPE}. Use auto, patch, minor, or major."
    exit 1
    ;;
esac

# sed reads the whole list: head could close the pipe early and fail the pipeline under pipefail.
LATEST_TAG=$(git tag --list 'v[0-9]*.[0-9]*.[0-9]*' --sort=-v:refname | sed -n 1p)

IFS='.' read -r MAJOR MINOR PATCH <<< "${LATEST_TAG#v}"

if [[ "${BUMP_TYPE}" == "auto" ]]; then
  RANGE="${LATEST_TAG:+${LATEST_TAG}..}HEAD"
  # Merge commits ("Merge pull request ...") carry no type, the merged commits do.
  SUBJECTS=$(git log --no-merges --format=%s "${RANGE}")
  BODIES=$(git log --no-merges --format=%B "${RANGE}")

  if grep -qE '^[a-z]+(\([^)]*\))?!:' <<< "${SUBJECTS}" || grep -qE '^BREAKING[ -]CHANGE:' <<< "${BODIES}"; then
    BUMP_TYPE="major"
    [[ "${MAJOR:-0}" -eq 0 ]] && BUMP_TYPE="minor"
  elif grep -qE '^feat(\([^)]*\))?:' <<< "${SUBJECTS}"; then
    BUMP_TYPE="minor"
  elif grep -qE '^fix(\([^)]*\))?:' <<< "${SUBJECTS}"; then
    BUMP_TYPE="patch"
  else
    echo "No feat/fix commits since ${LATEST_TAG:-the beginning}, nothing to release"
    exit 0
  fi
fi

case "${BUMP_TYPE}" in
  "patch")
    PATCH=$((PATCH + 1))
    ;;
  "minor")
    MINOR=$((MINOR + 1))
    PATCH=0
    ;;
  "major")
    MAJOR=$((MAJOR + 1))
    MINOR=0
    PATCH=0
    ;;
esac

NEW_VERSION="${MAJOR}.${MINOR}.${PATCH}"

echo "Tagging v${NEW_VERSION} (${BUMP_TYPE})"
git tag "v${NEW_VERSION}"
git push origin "v${NEW_VERSION}"

if [[ -n "${GITHUB_OUTPUT}" ]]; then
  echo "tag=v${NEW_VERSION}" >> "${GITHUB_OUTPUT}"
fi
