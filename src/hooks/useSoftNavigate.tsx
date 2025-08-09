import {type NavigateOptions, type Path, useNavigate} from "react-router-dom";
import {useTransition} from "react";

/**
 * @desc router-future: v7_startTransition 기능이 없더라도
 *       Fallback을 기다린 후 화면을 부드럽게 전환하는 CustomHook
 * @returns {(path: string | Partial<Path>, options?: NavigateOptions) => void}
 */
export default function useSoftNavigate(): (
    path: string | Partial<Path>,
    options?: NavigateOptions
) => void {
    const [, startTransition] = useTransition();
    const navigate = useNavigate();

    return (path, options) =>
        startTransition(() => navigate(path, options));
}